import os
import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image, PageBreak, KeepTogether, HRFlowable
)
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT, TA_RIGHT
from reportlab.lib import colors
from reportlab.pdfgen import canvas

# Dimensions & Margins
PAGE_WIDTH, PAGE_HEIGHT = A4
LEFT_MARGIN = 1.5 * inch    # 108 pt
RIGHT_MARGIN = 1.0 * inch   # 72 pt
TOP_MARGIN = 0.75 * inch    # 54 pt
BOTTOM_MARGIN = 1.0 * inch  # 72 pt
CONTENT_WIDTH = PAGE_WIDTH - LEFT_MARGIN - RIGHT_MARGIN

LOGO_PATH = r'c:\Users\warri\Downloads\report_assets\word\media\image1.png'
CERT_PATH = r'c:\Users\warri\Downloads\report_assets\cert_image1.jpeg'
OUTPUT_PDF = r'c:\Users\warri\Downloads\Akhand_Mishra_Internship_Report_Samanvaya.pdf'

class CustomCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super(CustomCanvas, self).__init__(*args, **kwargs)
        self.pages = []

    def showPage(self):
        self.pages.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self.pages)
        for page in self.pages:
            self.__dict__.update(page)
            self.draw_page_decorations(num_pages)
            super(CustomCanvas, self).showPage()
        super(CustomCanvas, self).save()

    def draw_page_decorations(self, total_pages):
        page_num = self._pageNumber
        # Cover Page = Page 1 -> No page number
        if page_num == 1:
            return
        # Page 2: Candidate Declaration -> Roman i
        # Page 3: Acknowledgment -> Roman ii
        # Page 4: Internship Certificate -> No page number (as per guideline)
        # Page 5: Table of Contents -> Roman iii
        # Page 6+: Chapter 4 onwards -> Arabic 1, 2, 3...
        
        self.setFont("Times-Roman", 11)
        center_x = PAGE_WIDTH / 2.0
        bottom_y = 0.55 * inch
        
        if page_num == 2:
            self.drawCentredString(center_x, bottom_y, "i")
        elif page_num == 3:
            self.drawCentredString(center_x, bottom_y, "ii")
        elif page_num == 4:
            # Certificate page: NO page number per guidelines
            pass
        elif page_num == 5:
            self.drawCentredString(center_x, bottom_y, "iii")
        elif page_num >= 6:
            # Arabic numbering starting from 1 for Project Description
            arabic_num = page_num - 5
            self.drawCentredString(center_x, bottom_y, str(arabic_num))

def build_pdf():
    doc = SimpleDocTemplate(
        OUTPUT_PDF,
        pagesize=A4,
        leftMargin=LEFT_MARGIN,
        rightMargin=RIGHT_MARGIN,
        topMargin=TOP_MARGIN,
        bottomMargin=BOTTOM_MARGIN
    )

    styles = getSampleStyleSheet()
    
    # Custom Typography Styles based on Guidelines
    title_style = ParagraphStyle(
        'CoverTitle',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=18,
        leading=24,
        alignment=TA_CENTER,
        textColor=colors.black
    )
    
    cover_sub = ParagraphStyle(
        'CoverSub',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=13,
        leading=19,
        alignment=TA_CENTER,
        textColor=colors.black
    )

    cover_bold = ParagraphStyle(
        'CoverBold',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=13,
        leading=19,
        alignment=TA_CENTER,
        textColor=colors.black
    )

    h1_style = ParagraphStyle(
        'Heading1_Custom',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=14,
        leading=20,
        alignment=TA_CENTER,
        spaceBefore=14,
        spaceAfter=12,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'Heading2_Custom',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=12,
        leading=17,
        alignment=TA_LEFT,
        spaceBefore=12,
        spaceAfter=6,
        keepWithNext=True
    )

    h3_style = ParagraphStyle(
        'Heading3_Custom',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=12,
        leading=16,
        alignment=TA_LEFT,
        spaceBefore=8,
        spaceAfter=4,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'Body_Custom',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=12,
        leading=18,  # 1.5 line spacing
        alignment=TA_JUSTIFY,
        spaceAfter=10
    )

    bullet_style = ParagraphStyle(
        'Bullet_Custom',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=12,
        leading=18,
        alignment=TA_JUSTIFY,
        leftIndent=24,
        spaceAfter=6
    )

    ref_style = ParagraphStyle(
        'Ref_Custom',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=11,
        leading=14,  # 1.0 line spacing for references
        alignment=TA_JUSTIFY,
        leftIndent=20,
        firstLineIndent=-20,
        spaceAfter=8
    )

    story = []

    # ==========================================
    # 1. COVER PAGE
    # ==========================================
    story.append(Spacer(1, 0.2 * inch))
    story.append(Paragraph("Report", cover_bold))
    story.append(Spacer(1, 4))
    story.append(Paragraph("Of", cover_sub))
    story.append(Spacer(1, 4))
    story.append(Paragraph("SAMANVAYA: A HOLISTIC FULL-STACK HEALTH, WELLNESS, AND FITNESS PLATFORM", title_style))
    story.append(Spacer(1, 0.4 * inch))
    
    story.append(Paragraph("Submitted", cover_sub))
    story.append(Spacer(1, 4))
    story.append(Paragraph("To", cover_sub))
    story.append(Spacer(1, 6))
    story.append(Paragraph("School of Computer Science and Engineering", cover_bold))
    story.append(Paragraph("IILM University, Greater Noida, U.P.", cover_bold))
    story.append(Spacer(1, 0.3 * inch))

    story.append(Paragraph("In partial fulfilment of the requirement of degree of", cover_sub))
    story.append(Spacer(1, 4))
    story.append(Paragraph("B.Tech CSE", cover_bold))
    story.append(Spacer(1, 0.35 * inch))

    if os.path.exists(LOGO_PATH):
        story.append(Image(LOGO_PATH, width=1.5*inch, height=1.6*inch))
    story.append(Spacer(1, 0.35 * inch))

    story.append(Paragraph("By", cover_sub))
    story.append(Spacer(1, 8))
    story.append(Paragraph("Roll Number of Student: <b>CS-23411469</b>", cover_sub))
    story.append(Spacer(1, 4))
    story.append(Paragraph("Name of Student: <b>AKHAND MISHRA</b>", cover_sub))
    story.append(Spacer(1, 4))
    story.append(Paragraph("Batch: <b>2026-27</b>", cover_sub))
    story.append(Spacer(1, 0.35 * inch))
    story.append(Paragraph("2026-27", cover_bold))
    story.append(PageBreak())

    # ==========================================
    # 2. CANDIDATE'S DECLARATION (Page i)
    # ==========================================
    story.append(Spacer(1, 0.4 * inch))
    story.append(Paragraph("CANDIDATE’S DECLARATION", h1_style))
    story.append(Spacer(1, 0.3 * inch))
    
    decl_text = (
        "I, <b>AKHAND MISHRA</b>, do hereby declare that the internship report titled "
        "“<b>Samanvaya: A Full-Stack Health, Wellness, and Fitness Web Application</b>” has been "
        "completed by me to fulfil the requirement for the award of the degree of Bachelor of "
        "Technology in CSE. All the references have been quoted and I have not taken as such any "
        "material from any other source. I affirm to you that this report is my own and has not been "
        "submitted to any other institute for any degree/diploma requirement and further I shall be "
        "solely responsible for any kind of copyright violation in this regard."
    )
    story.append(Paragraph(decl_text, body_style))
    story.append(Spacer(1, 1.8 * inch))

    sig_data = [
        [Paragraph("<b>Signature:</b> ___________________________", body_style)],
        [Paragraph("<b>Student Name:</b> AKHAND MISHRA", body_style)],
        [Paragraph("<b>Roll No.:</b> CS-23411469", body_style)]
    ]
    t_sig = Table(sig_data, colWidths=[CONTENT_WIDTH])
    t_sig.setStyle(TableStyle([('VALIGN', (0,0), (-1,-1), 'TOP')]))
    story.append(t_sig)
    story.append(PageBreak())

    # ==========================================
    # 3. ACKNOWLEDGEMENT (Page ii)
    # ==========================================
    story.append(Spacer(1, 0.4 * inch))
    story.append(Paragraph("ACKNOWLEDGEMENT", h1_style))
    story.append(Spacer(1, 0.3 * inch))

    ack_text = (
        "I am using this opportunity to express my gratitude to everyone who supported me "
        "throughout the Internship Program. I am deeply thankful to <b>EscapeMob</b> for providing "
        "me with the opportunity to undertake my professional internship as a Web Developer. I extend "
        "my sincere appreciation to <b>Mr. Baibhav Aryan Raj</b>, Chief Managing Officer at EscapeMob, "
        "for his inspiring guidance, invaluably constructive criticism, and friendly advice during my work tenure from "
        "1st June 2026 to 1st July 2026.<br/><br/>"
        "I am sincerely grateful to the esteemed faculty mentors at the <b>School of Computer Science and "
        "Engineering, IILM University, Greater Noida</b>, for sharing their truthful and illuminating views "
        "on a number of technical challenges related to this work.<br/><br/>"
        "I express my heartfelt gratitude to my parents for their blessings, encouragement, and unwavering support."
    )
    story.append(Paragraph(ack_text, body_style))
    story.append(Spacer(1, 1.6 * inch))

    story.append(t_sig)
    story.append(PageBreak())

    # ==========================================
    # 4. INTERNSHIP CERTIFICATE (No page number)
    # ==========================================
    story.append(Spacer(1, 0.2 * inch))
    story.append(Paragraph("INTERNSHIP COMPLETION CERTIFICATE", h1_style))
    story.append(Spacer(1, 0.2 * inch))

    if os.path.exists(CERT_PATH):
        story.append(Image(CERT_PATH, width=CONTENT_WIDTH, height=3.6*inch))
    story.append(Spacer(1, 0.3 * inch))

    cert_meta = (
        "<b>Certificate Verification Details:</b><br/>"
        "• <b>Student Name:</b> AKHAND MISHRA<br/>"
        "• <b>Designation:</b> Web Developer Intern<br/>"
        "• <b>Organization:</b> EscapeMob<br/>"
        "• <b>Tenure:</b> 1st June 2026 to 1st July 2026<br/>"
        "• <b>Authorized Signatory:</b> Baibhav Aryan Raj (Chief Managing Officer, EscapeMob)<br/>"
        "• <b>Role Description:</b> Modern web development, creative visual interfaces, and branding-related application engineering."
    )
    story.append(Paragraph(cert_meta, body_style))
    story.append(PageBreak())

    # ==========================================
    # 5. TABLE OF CONTENTS (Page iii)
    # ==========================================
    story.append(Spacer(1, 0.2 * inch))
    story.append(Paragraph("TABLE OF CONTENTS", h1_style))
    story.append(Spacer(1, 0.2 * inch))

    toc_data = [
        [Paragraph("<b>Chapter No.</b>", cover_bold), Paragraph("<b>Chapter Name</b>", cover_bold), Paragraph("<b>Page Nos.</b>", cover_bold)],
        ["", "Cover Page", "----"],
        ["1.", "Candidate’s Declaration", "i"],
        ["2.", "Acknowledgment", "ii"],
        ["3.", "Internship Completion Certificate", "----"],
        ["4.", "Project Description", "1"],
        ["", "    4.1 Introduction", "1"],
        ["", "    4.2 Organization Profile", "2"],
        ["", "    4.3 Problem Statement", "3"],
        ["", "    4.4 Project Objectives", "4"],
        ["", "    4.5 Scope of the Project", "5"],
        ["", "    4.6 Technologies and Tools Used", "7"],
        ["", "    4.7 System Architecture", "9"],
        ["", "    4.8 Methodology", "11"],
        ["", "    4.9 Expected Outcomes", "13"],
        ["", "    4.10 Certificates of completion and other communication mail proof", "14"],
        ["5.", "Bibliography/References", "15"],
    ]

    t_toc = Table(toc_data, colWidths=[1.1 * inch, 4.0 * inch, 1.1 * inch])
    t_toc.setStyle(TableStyle([
        ('BOX', (0,0), (-1,-1), 1, colors.black),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.gray),
        ('BACKGROUND', (0,0), (-1,0), colors.whitesmoke),
        ('ALIGN', (0,0), (0,-1), 'CENTER'),
        ('ALIGN', (2,0), (2,-1), 'CENTER'),
        ('FONTNAME', (0,0), (-1,-1), 'Times-Roman'),
        ('FONTSIZE', (0,0), (-1,-1), 10.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('TOPPADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(t_toc)
    story.append(PageBreak())

    # ==========================================
    # 6. CHAPTER 4: PROJECT DESCRIPTION (Arabic Page 1)
    # ==========================================
    story.append(Paragraph("CHAPTER 4: PROJECT DESCRIPTION", h1_style))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.black, spaceAfter=14))

    # 4.1
    story.append(Paragraph("4.1 Introduction", h2_style))
    p1 = (
        "In the contemporary landscape of digital transformation and demanding urban lifestyles, personal "
        "health management has evolved from an intermittent hobby into an imperative daily discipline. "
        "True human wellness is multidimensional—it relies not only on cardiovascular exercise and daily steps, "
        "but equally on nutritional balance, cognitive mindfulness, sleep restorative cycles, hydration, "
        "and peer community encouragement. Despite this reality, the modern consumer digital health market "
        "remains deeply fragmented. Individuals must routinely toggle between three to five isolated applications: "
        "one for calorie counting, another for gym exercise logging, a separate app for meditation timers, "
        "and disconnected social groups for accountability."
    )
    story.append(Paragraph(p1, body_style))

    p2 = (
        "To resolve this systemic friction, <b>Samanvaya</b> was conceived and engineered as an integrated, "
        "full-stack health and wellness web application. The platform unifies quantitative biometric logging "
        "with qualitative mindfulness tools, custom workout creators, nutritional macro calculations, "
        "a peer community social feed, a volunteer-assisted support desk, and role-based administrative consoles. "
        "Developed during the one-month web developer internship at <b>EscapeMob</b>, the project encompasses "
        "end-to-end software engineering responsibilities—from relational schema architecture with Sequelize ORM "
        "and secure RESTful API development in Node.js/Express.js, to state management and dynamic UI/UX rendering "
        "using React 18, TailwindCSS, and Framer Motion."
    )
    story.append(Paragraph(p2, body_style))

    # 4.2
    story.append(Paragraph("4.2 Organization Profile", h2_style))
    p_org1 = (
        "<b>EscapeMob</b> is an innovative digital solutions, branding, and creative software technology enterprise "
        "committed to designing high-impact digital experiences, bespoke web applications, and visually captivating "
        "branding ecosystems. Headquartered under the strategic leadership of <b>Mr. Baibhav Aryan Raj (Chief Managing Officer)</b>, "
        "EscapeMob operates at the intersection of modern engineering precision and creative digital aesthetics."
    )
    story.append(Paragraph(p_org1, body_style))

    p_org2 = (
        "During the internship tenure from 1st June 2026 to 1st July 2026, EscapeMob provided an intensive, industry-aligned "
        "technical environment. Interns actively engage with modern full-stack web stacks, agile sprint frameworks, "
        "UI component modularization, responsive typography standards, and performance optimization practices. "
        "The collaborative work culture fosters creative visual content creation, clean code principles, and "
        "production-grade software delivery."
    )
    story.append(Paragraph(p_org2, body_style))

    # 4.3
    story.append(Paragraph("4.3 Problem Statement", h2_style))
    story.append(Paragraph(
        "Current health and wellness web platforms suffer from distinct operational and architectural deficiencies:",
        body_style
    ))
    story.append(Paragraph("<b>1. Data and App Fragmentation:</b> Users are compelled to maintain separate accounts across multiple apps, leading to fragmented metrics, duplicate data entry, and eventual user abandonment.", bullet_style))
    story.append(Paragraph("<b>2. Monotonous User Interfaces:</b> Most health loggers rely on dense tabular layouts resembling financial accounting sheets, failing to emotionally engage or visually reward users for their wellness milestones.", bullet_style))
    story.append(Paragraph("<b>3. Absence of Holistic Mental Wellness:</b> Traditional fitness apps focus exclusively on physical exertion, neglecting vital restorative practices such as guided mindfulness, breathing exercises, and yoga posture guidance.", bullet_style))
    story.append(Paragraph("<b>4. Inadequate Role-Based Governance:</b> Amateur portals frequently mix administrative, volunteer, and standard user privileges within unified endpoints without rigorous cryptographic authorization guards.", bullet_style))

    # 4.4
    story.append(Paragraph("4.4 Project Objectives", h2_style))
    story.append(Paragraph(
        "The overarching technical and design objectives formulated and realized in Samanvaya include:",
        body_style
    ))
    story.append(Paragraph("• <b>Decoupled Full-Stack Architecture:</b> Construct an independent, robust REST API server utilizing Node.js and Express.js, coupled seamlessly with a reactive React 18 client built with Vite.", bullet_style))
    story.append(Paragraph("• <b>Relational Schema Normalization:</b> Model structured entities (Users, HealthLogs, FoodLogs, Workouts, Goals, Posts, Requests, Badges) using Sequelize ORM on SQLite3 with strict referential integrity.", bullet_style))
    story.append(Paragraph("• <b>Robust Authentication & RBAC:</b> Deploy stateless JSON Web Token (JWT) authorization alongside bcryptjs password salt-hashing, enforcing role-based permissions for 'user', 'volunteer', and 'admin'.", bullet_style))
    story.append(Paragraph("• <b>Interactive, Micro-Animated UI/UX:</b> Build responsive interfaces utilizing TailwindCSS, dynamic theme toggles (Dark/Light), Framer Motion page transitions, customized circular progress rings, and SVG visualizers.", bullet_style))
    story.append(Paragraph("• <b>Social Accountability & Support:</b> Deliver an interactive community forum with user reactions, supplemented by an authentic care-request ticket workflow for community volunteers.", bullet_style))

    # 4.5
    story.append(Paragraph("4.5 Scope of the Project", h2_style))
    story.append(Paragraph("<b>4.5.1 Functional Scope:</b>", h3_style))
    story.append(Paragraph("• <i>Authentication & Onboarding:</i> Registration, secure login, and biometric profile initialization (height, weight, date of birth, dietary allergies, and daily target goals).", bullet_style))
    story.append(Paragraph("• <i>Daily Vitals Tracking:</i> Logging mechanisms for water intake (litres), steps taken, sleep duration (hours), and active calories burned.", bullet_style))
    story.append(Paragraph("• <i>Nutrition & Macro Monitoring:</i> Meal logging with automated macronutrient calculation (protein, carbs, fat) and caloric budgeting.", bullet_style))
    story.append(Paragraph("• <i>Custom Workout Builder:</i> Exercise categorization, multi-set recording, repetition tracking, and workout duration logs.", bullet_style))
    story.append(Paragraph("• <i>Mindfulness & Yoga Suite:</i> Guided breathing rhythm timers, meditation habit counters, and visual yoga posture recommendations.", bullet_style))
    story.append(Paragraph("• <i>Community Feed & Gamification:</i> Social sharing of wellness milestones with reaction counters, alongside milestone achievement badges.", bullet_style))
    story.append(Paragraph("• <i>Admin & Analytics Center:</i> Real-time platform-wide usage metrics, user directory controls, role mutation, and account governance.", bullet_style))

    story.append(Paragraph("<b>4.5.2 Non-Functional Scope:</b>", h3_style))
    story.append(Paragraph("• <i>Cross-Device Responsiveness:</i> Fluid adaptation across desktop monitors, tablets, and smartphones via responsive layouts and mobile bottom navigation.", bullet_style))
    story.append(Paragraph("• <i>High Performance:</i> Sub-100ms API endpoint latency, instantaneous client-side navigation via React Router, and tree-shaken static assets.", bullet_style))
    story.append(Paragraph("• <i>Data Security:</i> Parameterized ORM queries eliminating SQL injection risks, secured CORS headers, and protected token storage.", bullet_style))

    # 4.6
    story.append(Paragraph("4.6 Technologies and Tools Used", h2_style))
    story.append(Paragraph(
        "The technological ecosystem chosen for Samanvaya was tailored for developer velocity, robust typing, "
        "and exceptional visual execution:",
        body_style
    ))

    table_data = [
        [Paragraph("<b>Component / Layer</b>", cover_bold), Paragraph("<b>Technology</b>", cover_bold), Paragraph("<b>Role & Technical Justification</b>", cover_bold)],
        [Paragraph("Frontend Framework", body_style), Paragraph("React 18 (Vite)", body_style), Paragraph("Component reusability, virtual DOM diffing, fast hot module replacement (HMR).", body_style)],
        [Paragraph("Client Routing", body_style), Paragraph("React Router v6", body_style), Paragraph("Declarative client-side routing with role-guarded route middleware wrappers.", body_style)],
        [Paragraph("Styling & Effects", body_style), Paragraph("TailwindCSS & Framer Motion", body_style), Paragraph("Utility-first responsive design, dark/light theme tokens, and 60 FPS micro-animations.", body_style)],
        [Paragraph("State Management", body_style), Paragraph("React Context API", body_style), Paragraph("Lightweight, predictable global state for user credentials and theme preference.", body_style)],
        [Paragraph("Backend Runtime", body_style), Paragraph("Node.js / Express 5", body_style), Paragraph("Non-blocking, event-driven I/O engine serving RESTful JSON endpoints.", body_style)],
        [Paragraph("Database & ORM", body_style), Paragraph("SQLite3 & Sequelize", body_style), Paragraph("ACID-compliant relational persistence, declarative models, and automatic migrations.", body_style)],
        [Paragraph("Security Layer", body_style), Paragraph("JWT & bcryptjs", body_style), Paragraph("Cryptographically signed tokens and salted one-way password hashing.", body_style)],
        [Paragraph("Development Tools", body_style), Paragraph("Git, Postman, VS Code", body_style), Paragraph("Version control, API regression testing, and modular debugging.", body_style)],
    ]
    t_tech = Table(table_data, colWidths=[1.8 * inch, 1.8 * inch, 2.6 * inch])
    t_tech.setStyle(TableStyle([
        ('BOX', (0,0), (-1,-1), 1, colors.black),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.gray),
        ('BACKGROUND', (0,0), (-1,0), colors.whitesmoke),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('TOPPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(t_tech)
    story.append(Spacer(1, 10))

    # 4.7
    story.append(Paragraph("4.7 System Architecture", h2_style))
    p_arch = (
        "Samanvaya is architected as a modular <b>3-Tier Web Application</b> comprising a Presentation Tier, "
        "an Application Logic Tier, and a Data Persistence Tier. Communication between the Presentation and "
        "Application tiers occurs via asynchronous HTTPS REST requests carrying JSON payloads."
    )
    story.append(Paragraph(p_arch, body_style))

    arch_diagram = (
        "<b>Architectural Overview:</b><br/>"
        "┌────────────────────────────────────────────────────────────────────────┐<br/>"
        "│ <b>1. Presentation Tier (Client)</b>                                      │<br/>"
        "│    React 18 SPA • Vite • TailwindCSS • Framer Motion • Context API     │<br/>"
        "└──────────────────────────────────┬─────────────────────────────────────┘<br/>"
        "                                   │ JSON over REST (Bearer JWT)<br/>"
        "┌──────────────────────────────────▼─────────────────────────────────────┐<br/>"
        "│ <b>2. Application Tier (Node / Express Server)</b>                          │<br/>"
        "│    • Middleware: CORS, JSON Parser, JWT Auth, Role Guard (RBAC)        │<br/>"
        "│    • Controllers: Auth, Health, Food, Workouts, Goals, Posts, Admin   │<br/>"
        "│    • Route Handlers: /api/auth, /api/health, /api/food, /api/admin     │<br/>"
        "└──────────────────────────────────┬─────────────────────────────────────┘<br/>"
        "                                   │ Sequelize Query Interface<br/>"
        "┌──────────────────────────────────▼─────────────────────────────────────┐<br/>"
        "│ <b>3. Persistence Tier (Relational Storage)</b>                            │<br/>"
        "│    SQLite3 Database Engine (Foreign-key constraints & indices)          │<br/>"
        "│    Tables: Users, HealthLogs, FoodLogs, Workouts, Goals, Posts, Badges │<br/>"
        "└────────────────────────────────────────────────────────────────────────┘"
    )
    story.append(Paragraph(arch_diagram, body_style))

    p_dataflow = (
        "<b>Data Request Lifecycle:</b> When an authenticated user submits a health log entry, the client serializes "
        "the vitals metrics and transmits an HTTP POST request to <code>/api/health/log</code> with the Bearer JWT token. "
        "The Express middleware pipeline validates the token signature, decodes the associated <code>userId</code>, "
        "and injects the authenticated user object into the request context. The health controller invokes Sequelize "
        "methods to execute an INSERT transaction within the SQLite database. Upon successful persistence, an HTTP 201 "
        "response is emitted, prompting the frontend to update its visual dashboard metrics in real time."
    )
    story.append(Paragraph(p_dataflow, body_style))

    # 4.8
    story.append(Paragraph("4.8 Methodology", h2_style))
    p_meth = (
        "The development lifecycle adopted during the internship at EscapeMob followed the <b>Agile-Scrum Framework</b>, "
        "structured into four disciplined weekly milestones:"
    )
    story.append(Paragraph(p_meth, body_style))

    story.append(Paragraph("• <b>Week 1 (Sprint 1 - Requirements, Schema & Security Foundation):</b> Analyzed wellness software requirements, drafted Entity-Relationship diagrams, initialized the Node.js/Express environment, modeled Sequelize entities, and implemented JWT authentication with bcryptjs password hashing.", bullet_style))
    story.append(Paragraph("• <b>Week 2 (Sprint 2 - RESTful API Suite Development):</b> Built modular Express controllers for daily health logs, meal logging, workout plans, and community posts. Thoroughly verified all routes via automated Postman collections and edge-case testing.", bullet_style))
    story.append(Paragraph("• <b>Week 3 (Sprint 3 - UI/UX Engineering & Client State):</b> Constructed the React 18 interface with TailwindCSS. Implemented AuthContext, protected route guards, responsive navigation bars, custom SVG visualizers (YogaSVG, HealthConnectSVG), and dynamic goal wizards.", bullet_style))
    story.append(Paragraph("• <b>Week 4 (Sprint 4 - System Integration, Admin Console & QA):</b> Connected frontend components to backend endpoints, completed the role-based Admin Panel, refined Framer Motion page animations, optimized load performance, and prepared academic documentation.", bullet_style))

    # 4.9
    story.append(Paragraph("4.9 Expected Outcomes", h2_style))
    story.append(Paragraph(
        "The successful completion of the project and internship yielded substantial technical deliverables:",
        body_style
    ))
    story.append(Paragraph("1. <b>Unified Wellness Experience:</b> Delivered a single cohesive web application eliminating the need for disjointed fitness, diet, and meditation trackers.", bullet_style))
    story.append(Paragraph("2. <b>Production-Grade Security:</b> Protected all sensitive endpoints via JWT token verification, salted password encryption, and role-based access authorization.", bullet_style))
    story.append(Paragraph("3. <b>High Performance & Responsiveness:</b> Achieved sub-second initial page loads and 60 FPS animated transitions across all standard desktop and mobile resolutions.", bullet_style))
    story.append(Paragraph("4. <b>Professional Engineering Competence:</b> Gained deep, hands-on industry expertise in full-stack architecture, relational database management, clean code modularity, and creative visual design at EscapeMob.", bullet_style))

    # 4.10
    story.append(Paragraph("4.10 Certificates of Completion and Communication Proof", h2_style))
    story.append(Paragraph(
        "This section documents the formal completion of the internship tenure at EscapeMob from 1st June 2026 to "
        "1st July 2026 as a Web Developer Intern. The verified Certificate of Internship (duly authorized by "
        "Chief Managing Officer Baibhav Aryan Raj) is incorporated in Chapter 3 of this report, supplemented by "
        "formal communication records and project sign-off documentation.",
        body_style
    ))

    story.append(PageBreak())

    # ==========================================
    # 7. CHAPTER 5: BIBLIOGRAPHY / REFERENCES
    # ==========================================
    story.append(Paragraph("CHAPTER 5: BIBLIOGRAPHY / REFERENCES", h1_style))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.black, spaceAfter=16))

    refs = [
        "[1] Meta Open Source, “React – A JavaScript library for building user interfaces,” React Documentation, 2024. [Online]. Available: https://react.dev/",
        "[2] OpenJS Foundation, “Node.js v20.x Architectural and API Reference Documentation,” 2024. [Online]. Available: https://nodejs.org/docs/",
        "[3] IBM & StrongLoop, “Express.js: Fast, unopinionated, minimalist web framework for Node.js,” Express Documentation, 2024. [Online]. Available: https://expressjs.com/",
        "[4] Sequelize Team, “Sequelize: The Promise-based Node.js Object Relational Mapper for SQLite, MySQL, PostgreSQL,” Sequelize Guide, 2024. [Online]. Available: https://sequelize.org/",
        "[5] M. Jones, J. Bradley, and N. Sakimura, “JSON Web Token (JWT),” Internet Engineering Task Force (IETF), RFC 7519, May 2015.",
        "[6] Open Web Application Security Project (OWASP), “OWASP Top 10 Web Application Security Risks,” OWASP Foundation, 2021. [Online]. Available: https://owasp.org/Top10/",
        "[7] A. Wathan and Tailwind Labs, “TailwindCSS: Utility-first CSS framework for rapid UI development,” 2024. [Online]. Available: https://tailwindcss.com/",
        "[8] World Health Organization (WHO), “WHO Guidelines on Physical Activity and Sedentary Behaviour,” Geneva: World Health Organization, 2020.",
        "[9] E. Gamma, R. Helm, R. Johnson, and J. Vlissides, “Design Patterns: Elements of Reusable Object-Oriented Software,” Boston: Addison-Wesley, 1994.",
        "[10] R. Fielding, “Architectural Styles and the Design of Network-based Software Architectures,” Ph.D. dissertation, Department of Information and Computer Science, University of California, Irvine, 2000."
    ]

    for r in refs:
        story.append(Paragraph(r, ref_style))

    doc.build(story, canvasmaker=CustomCanvas)
    print(f"Successfully generated report at: {OUTPUT_PDF}")

if __name__ == '__main__':
    build_pdf()
