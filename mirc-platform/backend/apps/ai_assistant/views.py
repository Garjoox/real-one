import re
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework import status
from apps.publications.models import Publication
from apps.projects.models import Project
from apps.research_areas.models import ResearchArea
from django.db.models import Q


class AIAssistantChatView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        message = request.data.get('message', '').strip()
        if not message:
            return Response({'error': 'Message is required'}, status=status.HTTP_400_BAD_REQUEST)

        # 1. Basic keyword cleaning and extraction
        words = re.findall(r'\w+', message.lower())
        stopwords = {
            'i', 'me', 'my', 'myself', 'we', 'our', 'ours', 'ourselves', 'you', 'your', 'yours', 
            'he', 'him', 'his', 'himself', 'she', 'her', 'hers', 'herself', 'it', 'its', 'itself', 
            'they', 'them', 'their', 'theirs', 'themselves', 'what', 'which', 'who', 'whom', 'this', 
            'that', 'these', 'those', 'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 
            'has', 'had', 'having', 'do', 'does', 'did', 'doing', 'a', 'an', 'the', 'and', 'but', 'if', 
            'or', 'because', 'as', 'until', 'while', 'of', 'at', 'by', 'for', 'with', 'about', 'against', 
            'between', 'into', 'through', 'during', 'before', 'after', 'above', 'below', 'to', 'from', 
            'up', 'down', 'in', 'out', 'on', 'off', 'over', 'under', 'again', 'further', 'then', 'once', 
            'here', 'there', 'when', 'where', 'why', 'how', 'all', 'any', 'both', 'each', 'few', 'more', 
            'most', 'other', 'some', 'such', 'no', 'nor', 'not', 'only', 'own', 'same', 'so', 'than', 
            'too', 'very', 's', 't', 'can', 'will', 'just', 'don', 'should', 'now', 'somalia', 'somali'
        }
        
        keywords = [w for w in words if w not in stopwords and len(w) > 2]
        
        # 2. Search logic
        publications = []
        projects = []
        research_areas = []

        if keywords:
            pub_query = Q()
            proj_query = Q()
            area_query = Q()
            for kw in keywords:
                pub_query |= Q(title__icontains=kw) | Q(abstract__icontains=kw) | Q(keywords__icontains=kw)
                proj_query |= Q(title__icontains=kw) | Q(description__icontains=kw)
                area_query |= Q(name__icontains=kw) | Q(description__icontains=kw)

            publications = Publication.objects.filter(pub_query & Q(is_published=True))[:3]
            projects = Project.objects.filter(proj_query)[:2]
            research_areas = ResearchArea.objects.filter(area_query)[:2]
        else:
            # Empty keyword fallback or generic question, search general terms or return latest
            publications = Publication.objects.filter(is_published=True)[:2]
            projects = Project.objects.all()[:1]

        # 3. Construct natural language response
        response_text = ""
        cites = []

        # If user greetings
        greetings = ['hello', 'hi', 'hey', 'greetings', 'assalamualaikum']
        if any(g in message.lower() for g in greetings):
            response_text = "Hello! I am the Mudug Insight Research Center (MIRC) AI Policy Assistant. " \
                            "I can assist you with analyzing local research data, finding policy briefs, or exploring ongoing projects in Somalia. " \
                            "How can I help you today?\n\n"

        if len(publications) > 0 or len(projects) > 0:
            if not response_text:
                response_text = "I have analyzed MIRC's research repository regarding your query. Here is what I found:\n\n"
            
            if publications:
                response_text += "### Relevant Publications & Policy Briefs:\n"
                for pub in publications:
                    pub_type_str = pub.publication_type.replace('_', ' ').title()
                    response_text += f"- **[{pub.title}](/publications/{pub.slug})** ({pub_type_str}, {pub.publication_date.year})\n"
                    # Add snippet of abstract
                    snippet = pub.abstract[:180] + "..." if len(pub.abstract) > 180 else pub.abstract
                    response_text += f"  *Abstract Summary:* {snippet}\n"
                    cites.append({
                        'title': pub.title,
                        'slug': pub.slug,
                        'type': 'publication',
                        'author_list': ", ".join([a.get_full_name() or a.username for a in pub.authors.all()]),
                        'date': pub.publication_date.strftime('%B %d, %Y')
                    })
                response_text += "\n"

            if projects:
                response_text += "### Ongoing / Completed Projects:\n"
                for proj in projects:
                    status_str = proj.status.replace('_', ' ').title()
                    response_text += f"- **[{proj.title}](/projects/{proj.slug})** (Status: {status_str}, Area: {proj.research_area.name if proj.research_area else 'General'})\n"
                    desc_snippet = proj.description[:180] + "..." if len(proj.description) > 180 else proj.description
                    response_text += f"  *Description:* {desc_snippet}\n"
                    cites.append({
                        'title': proj.title,
                        'slug': proj.slug,
                        'type': 'project',
                        'status': status_str,
                        'location': proj.location
                    })
                response_text += "\n"
                
            response_text += "You can click on the links above to view full details, read abstracts, download PDFs, or check implementation timelines."
        else:
            response_text += "I couldn't find any specific publication or project in MIRC's database matching those exact search terms.\n\n" \
                            "However, MIRC conducts active policy analysis, research, and intervention in the following core areas:\n"
            
            all_areas = ResearchArea.objects.all()[:6]
            for area in all_areas:
                response_text += f"- **{area.name}**: {area.description[:120]}...\n"
                
            response_text += "\nFeel free to rephrase your query with keywords like *Governance, Climate, Education, Economy, Security, or Mudug* to pull specific research documents."

        return Response({
            'message': response_text,
            'citations': cites
        }, status=status.HTTP_200_OK)
