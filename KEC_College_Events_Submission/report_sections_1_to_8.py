import os
from reportlab.lib import colors
from reportlab.platypus import Paragraph, Spacer, Table, TableStyle, Image, KeepTogether, PageBreak, HRFlowable

IMG_DIR = r"D:\College Event\KEC_College_Events_Submission\screenshots"

def create_callout(text, styles, title="NOTE / ARCHITECTURAL CLARIFICATION"):
    navy = colors.HexColor("#1E3A8A")
    bg = colors.HexColor("#F0F4F8")
    content = [
        Paragraph(f"<b>{title}</b>", styles['SubSubHeading']),
        Spacer(1, 3),
        Paragraph(text, styles['CalloutText'])
    ]
    t = Table([[content]], colWidths=[515])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), bg),
        ('BOX', (0,0), (-1,-1), 1, navy),
        ('TOPPADDING', (0,0), (-1,-1), 8),
        ('BOTTOMPADDING', (0,0), (-1,-1), 8),
        ('LEFTPADDING', (0,0), (-1,-1), 12),
        ('RIGHTPADDING', (0,0), (-1,-1), 12),
    ]))
    return t

def build_sections_1_to_8(styles):
    story = []
    
    # =========================================================================
    # SECTION 1: COVER PAGE
    # =========================================================================
    story.append(Spacer(1, 20))
    story.append(Paragraph("KUPPAM ENGINEERING COLLEGE", styles['CoverSubtitle']))
    story.append(Paragraph("<b>KEC COLLEGE EVENTS WEBSITE</b>", styles['CoverTitle']))
    story.append(Paragraph("Institutional Web Application for Campus Life, Event Management & Official Communications", styles['CoverSubtitle']))
    story.append(HRFlowable(width="100%", thickness=2, color=colors.HexColor("#1E3A8A"), spaceBefore=10, spaceAfter=20))
    
    # Campus Image on cover page if available
    campus_img_path = r"D:\College Event\public\images\college-campus.jpg"
    if os.path.exists(campus_img_path):
        story.append(Image(campus_img_path, width=480, height=200))
        story.append(Spacer(1, 15))

    meta_data = [
        [Paragraph("Project Title:", styles['CoverMetaLabel']), Paragraph("KEC College Events Website (Web Portal & Administrative CMS)", styles['CoverMetaVal'])],
        [Paragraph("Project Type:", styles['CoverMetaLabel']), Paragraph("College Website Development Project (Full-Stack Cloud Application)", styles['CoverMetaVal'])],
        [Paragraph("Prepared For:", styles['CoverMetaLabel']), Paragraph("College Management, Governing Body & Department of Computer Science and Engineering", styles['CoverMetaVal'])],
        [Paragraph("Institution:", styles['CoverMetaLabel']), Paragraph("Kuppam Engineering College (KEC), Kuppam, Chittoor District, Andhra Pradesh - 517425", styles['CoverMetaVal'])],
        [Paragraph("Academic Year:", styles['CoverMetaLabel']), Paragraph("2026 – 2027", styles['CoverMetaVal'])],
        [Paragraph("Lead Administrator:", styles['CoverMetaLabel']), Paragraph("SATHEESH (Role: System Administrator / Admin)", styles['CoverMetaVal'])],
        [Paragraph("Submission Date:", styles['CoverMetaLabel']), Paragraph("October 2026", styles['CoverMetaVal'])],
        [Paragraph("Project Status:", styles['CoverMetaLabel']), Paragraph("Fully Developed, Functionally Verified, and Production Ready", styles['CoverMetaVal'])],
    ]
    t_meta = Table(meta_data, colWidths=[140, 375])
    t_meta.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#F8FAFC")),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#CBD5E1")),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#E2E8F0")),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 10),
        ('RIGHTPADDING', (0,0), (-1,-1), 10),
    ]))
    story.append(t_meta)
    story.append(PageBreak())

    # =========================================================================
    # SECTION 2: ABSTRACT
    # =========================================================================
    story.append(Paragraph("2. Abstract & Executive Summary", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    
    story.append(Paragraph(
        "The <b>KEC College Events Website</b> is an institutional, full-stack digital portal specifically developed "
        "for <b>Kuppam Engineering College (KEC)</b>, Kuppam, Andhra Pradesh. The application provides a centralized, secure, "
        "and interactive ecosystem for coordinating, discovering, and documenting all academic festivals, technical symposiums, "
        "cultural meets, sports tournaments, club workshops, and administrative circulars. Prior to this implementation, event dissemination "
        "relied on fragmented physical notice boards, unarchived WhatsApp communications, and ad-hoc department circulars, "
        "leading to information bottlenecks, missed deadlines, and poor student participation.",
        styles['ReportBody']
    ))
    story.append(Paragraph(
        "To address these operational challenges, the KEC College Events Website introduces a modern, high-performance web architecture "
        "built with <b>React 19</b>, <b>Tailwind CSS v4</b>, <b>Vite 8</b>, and <b>Supabase Cloud (PostgreSQL 15+)</b>. Crucially, "
        "the portal incorporates a strict institutional security model: the public event pages are gated behind an administrative "
        "student roster verification system. Enrolled students sign in seamlessly using their <b>Hall Ticket Number</b> without requiring "
        "passwords or personal email OTPs, validated against an active institutional roster through serverless Edge Functions and rate-limited "
        "token minting. Simultaneously, authorized administrators access a dedicated Content Management System (CMS) protected by email, password, "
        "and database-level Row Level Security (RLS) to manage events, announcements, clubs, results, media galleries, contact enquiries, "
        "and website settings in real time.",
        styles['ReportBody']
    ))
    story.append(Paragraph(
        "This project documentation report presents a rigorous, evidence-based analysis of the existing codebase. Every module, database table, "
        "security policy, user workflow, and user interface component has been inspected, tested in a live execution environment, and verified "
        "directly from the source files. The result is an auditable, reliable, and comprehensive document tailored for formal submission to "
        "college management and academic evaluation committees.",
        styles['ReportBody']
    ))
    story.append(Spacer(1, 14))

    # Architectural Highlights Box
    story.append(create_callout(
        "<b>Institutional Status:</b> Completed, fully functional, and verified against live Supabase backend.<br/>"
        "<b>Access Gate:</b> Public website gated behind Hall Ticket Number verification; no public self-registration.<br/>"
        "<b>Administrative CMS:</b> Password-protected at /admin/login for authorized staff (Role: admin).<br/>"
        "<b>Data Sovereignty:</b> Hosted on Supabase Cloud PostgreSQL with fine-grained Row Level Security (RLS).",
        styles,
        title="SYSTEM HIGHLIGHTS AT A GLANCE"
    ))
    story.append(PageBreak())

    # =========================================================================
    # TABLE OF CONTENTS (PAGE 3)
    # =========================================================================
    story.append(Paragraph("Table of Contents", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=8))
    
    toc_data = [
        [Paragraph("1. Cover Page & Metadata", styles['TOCItem']), Paragraph("1", styles['TOCPage'])],
        [Paragraph("2. Abstract & Executive Summary", styles['TOCItem']), Paragraph("2", styles['TOCPage'])],
        [Paragraph("3. Introduction & Project Scope", styles['TOCItem']), Paragraph("4", styles['TOCPage'])],
        [Paragraph("4. Problem Statement & Institutional Context", styles['TOCItem']), Paragraph("4", styles['TOCPage'])],
        [Paragraph("5. Project Objectives & System Goals", styles['TOCItem']), Paragraph("5", styles['TOCPage'])],
        [Paragraph("6. Complete Website Features (Detailed Verification)", styles['TOCItem']), Paragraph("6", styles['TOCPage'])],
        [Paragraph("7. Technologies Used & Tech Stack Specification", styles['TOCItem']), Paragraph("10", styles['TOCPage'])],
        [Paragraph("8. System Architecture & Dual-Client Isolation", styles['TOCItem']), Paragraph("12", styles['TOCPage'])],
        [Paragraph("9. Module Description & Operational Workflows", styles['TOCItem']), Paragraph("14", styles['TOCPage'])],
        [Paragraph("10. Database Documentation & Relational Schema", styles['TOCItem']), Paragraph("16", styles['TOCPage'])],
        [Paragraph("11. Authentication & Security Architecture", styles['TOCItem']), Paragraph("20", styles['TOCPage'])],
        [Paragraph("12. User Guide: Student & Administrator Manuals", styles['TOCItem']), Paragraph("22", styles['TOCPage'])],
        [Paragraph("13. Visual Verification & Genuine Screenshots", styles['TOCItem']), Paragraph("23", styles['TOCPage'])],
        [Paragraph("14. Project Folder Structure & Source Code Tree", styles['TOCItem']), Paragraph("32", styles['TOCPage'])],
        [Paragraph("15. Installation, Configuration & Local Execution", styles['TOCItem']), Paragraph("33", styles['TOCPage'])],
        [Paragraph("16. Comprehensive Testing & Verification Results", styles['TOCItem']), Paragraph("34", styles['TOCPage'])],
        [Paragraph("17. Advantages & Institutional Value", styles['TOCItem']), Paragraph("35", styles['TOCPage'])],
        [Paragraph("18. System Limitations & Architectural Boundaries", styles['TOCItem']), Paragraph("35", styles['TOCPage'])],
        [Paragraph("19. Future Enhancements & Technology Roadmap", styles['TOCItem']), Paragraph("35", styles['TOCPage'])],
        [Paragraph("20. Maintenance, Administration & Handover Guide", styles['TOCItem']), Paragraph("37", styles['TOCPage'])],
        [Paragraph("21. Source Code Inventory & Security Precautions", styles['TOCItem']), Paragraph("37", styles['TOCPage'])],
        [Paragraph("22. Conclusion & Evaluator Summary", styles['TOCItem']), Paragraph("39", styles['TOCPage'])],
        [Paragraph("23. Final Verification & Submission Checklist", styles['TOCItem']), Paragraph("39", styles['TOCPage'])],
    ]
    t_toc = Table(toc_data, colWidths=[465, 50])
    t_toc.setStyle(TableStyle([
        ('LINEBELOW', (0,0), (-1,-1), 0.4, colors.HexColor("#E2E8F0")),
        ('TOPPADDING', (0,0), (-1,-1), 2.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
    ]))
    story.append(t_toc)
    story.append(PageBreak())

    # =========================================================================
    # SECTION 3: INTRODUCTION
    # =========================================================================
    story.append(Paragraph("3. Introduction", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    
    story.append(Paragraph("<b>3.1 Project Background</b>", styles['SubHeading']))
    story.append(Paragraph(
        "Kuppam Engineering College (KEC), established in Kuppam, Chittoor District, Andhra Pradesh, is a prestigious engineering institution "
        "committed to academic excellence, technological innovation, and holistic student development. Extracurricular activities, student clubs, "
        "technical symposiums, sports tournaments, and cultural celebrations play an essential role in preparing well-rounded engineering graduates. "
        "However, as the institution grew in student strength and department complexity, manual and decentralized communication methods "
        "proved inadequate for coordinating large-scale campus events.",
        styles['ReportBody']
    ))
    story.append(Paragraph(
        "The <b>KEC College Events Website</b> was conceived and engineered to establish an official, single point of truth for all campus happenings. "
        "It acts as a digital nexus connecting students, student club coordinators, faculty members, and college administrators on a unified platform.",
        styles['ReportBody']
    ))
    
    story.append(Paragraph("<b>3.2 Purpose and Scope</b>", styles['SubHeading']))
    story.append(Paragraph(
        "The primary purpose of the application is twofold: (1) to present an engaging, easily navigable, and secure digital portal where students "
        "can discover upcoming events, check detailed timelines, review eligibility and rules, view official announcements, explore campus updates, "
        "celebrate winners, and inspect photo galleries; and (2) to equip college administrators and faculty organizers with a comprehensive, "
        "intuitive, and zero-maintenance management dashboard where content can be created, updated, or archived in real time without redeploying code.",
        styles['ReportBody']
    ))

    story.append(Paragraph("<b>3.3 Intended Users</b>", styles['SubHeading']))
    story.append(Paragraph("The system is engineered with clear role-based user access boundaries:", styles['ReportBody']))
    story.append(Paragraph("• <b>Enrolled Students:</b> Authenticate via their official College Hall Ticket Number to access gated campus content, register for events, view notices, and check competition results.", styles['BulletText']))
    story.append(Paragraph("• <b>Student Club Coordinators & Student Leads:</b> Submit and monitor event schedules, showcase club activities, and publicize achievement rosters.", styles['BulletText']))
    story.append(Paragraph("• <b>Faculty Coordinators & Department Heads:</b> Oversee departmental workshops, verify competition winners, and issue official circulars.", styles['BulletText']))
    story.append(Paragraph("• <b>College Management & System Administrators:</b> Maintain master student rosters, manage administrative credentials, monitor contact enquiries, and configure institutional website settings.", styles['BulletText']))
    story.append(Spacer(1, 10))

    # =========================================================================
    # SECTION 4: PROBLEM STATEMENT
    # =========================================================================
    story.append(Paragraph("4. Problem Statement", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "Campus event management in large engineering colleges faces significant operational and logistical hurdles. Through direct analysis "
        "of existing institutional workflows, the following specific problems were identified:",
        styles['ReportBody']
    ))
    story.append(Paragraph(
        "<b>1. Information Fragmentation & Communication Delays:</b> Event announcements, guidelines, and registration links were traditionally "
        "scattered across physical department notice boards, classroom announcements, and ephemeral messaging groups. Students often missed "
        "critical deadlines or schedule changes due to delayed information propagation.",
        styles['ReportBodyIndent']
    ))
    story.append(Paragraph(
        "<b>2. Security & Roster Integrity Risks:</b> Traditional web applications either maintain open public registrations (allowing arbitrary external "
        "users to create accounts and flood registrations) or require tedious student email verification. An institutional portal requires "
        "guaranteed exclusivity to enrolled students without imposing password-fatigue or complex onboarding workflows.",
        styles['ReportBodyIndent']
    ))
    story.append(Paragraph(
        "<b>3. Absence of Centralized Result Archival:</b> Competition results, winner recognitions, and cash awards were rarely archived systematically. "
        "Achievements were lost over semesters, depriving students of an official verifiable record of their extracurricular accomplishments.",
        styles['ReportBodyIndent']
    ))
    story.append(Paragraph(
        "<b>4. Administrative Inflexibility & Code Dependencies:</b> Updating contact numbers, official website links, or circular attachments previously "
        "required contacting software developers to modify static source code and redeploy the website, introducing severe administrative friction.",
        styles['ReportBodyIndent']
    ))
    story.append(Spacer(1, 10))

    # =========================================================================
    # SECTION 5: PROJECT OBJECTIVES
    # =========================================================================
    story.append(Paragraph("5. Project Objectives", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph("The KEC College Events Website was engineered to achieve the following core objectives:", styles['ReportBody']))
    
    objectives = [
        ("Institutional Gating:", "Gate the entire college events portal behind a verified student login, ensuring that only enrolled students on the official administrative roster can access campus event details."),
        ("Passwordless Hall Ticket Authentication:", "Implement a frictionless sign-in mechanism where students authenticate using only their Hall Ticket Number, secured by serverless rate limiting and backend token minting."),
        ("Comprehensive Event Lifecycle Management:", "Provide a unified directory of technical, cultural, sports, and workshop events with structured schedules, rules, organizer contacts, eligibility criteria, and external registration links."),
        ("Priority-Aware Announcements Subsystem:", "Enable administrators to broadcast official notices categorized by urgency (Normal, Important, Urgent), target specific academic years (1st–4th Year) and semesters, and attach official PDF circulars with auto-expiry dates."),
        ("Dignitary & Guest Lecture Documentation:", "Document guest speaker sessions, industrial visits, and VIP inaugurations through a dedicated Campus Updates module."),
        ("Digital Hall of Fame (Results & Podium):", "Establish an official results portal featuring podium winners, runners-up, department affiliations, and photos to celebrate student talent."),
        ("Administrative Content Management System (CMS):", "Empower authorized staff with a password-protected, role-enforced dashboard to perform full CRUD operations on all content without technical intervention."),
        ("Dynamic Site Settings & Institutional Branding:", "Provide an administrative interface to configure college contact numbers, official WhatsApp links, address, and social links stored in a singleton database row."),
        ("Bulk Student Onboarding via Excel/CSV:", "Incorporate client-side spreadsheet parsing using SheetJS to allow batch uploading of student rosters, automatically detecting duplicates and format errors.")
    ]
    for title, desc in objectives:
        story.append(Paragraph(f"• <b>{title}</b> {desc}", styles['BulletText']))
    
    story.append(PageBreak())

    # =========================================================================
    # SECTION 6: COMPLETE WEBSITE FEATURES
    # =========================================================================
    story.append(Paragraph("6. Complete Website Features", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "A rigorous, line-by-line inspection of the project folder was conducted. Below is an exhaustive documentation of all implemented, "
        "partially implemented, and architectural features discovered in the codebase.",
        styles['ReportBody']
    ))

    features_detail = [
        ("6.1 Home Page & Institutional Showcase", 
         "The home page (<code>src/pages/Home.jsx</code>) acts as the interactive entrance to the college events ecosystem. It includes: "
         "(1) a dynamic Hero section featuring high-resolution campus photography (<code>/images/college-campus.jpg</code>), institutional tagline ('Discover. Participate. Celebrate.'), "
         "and quick action buttons ('Explore Campus Hub', 'View Upcoming Events'); (2) an Upcoming Activities live countdown banner (<code>src/components/UpcomingActivities.jsx</code>) "
         "that highlights the nearest major activity with a live countdown timer and direct external link; (3) an urgent Announcements ticker; (4) an About section summarizing KEC's vision; "
         "(5) an Event Categories grid highlighting Technical Festivals, Cultural Fests, Sports & Games, and Workshops; (6) Latest Results showcase; "
         "(7) Home Gallery preview; (8) Contact & Campus Location cards; and (9) Call-to-Action footer cards.",
         "Public (gated behind student login session)",
         "Implemented"),

        ("6.2 Student Registration & Roster Onboarding",
         "A critical architectural finding: <b>There is NO public student self-registration form on the website.</b> Instead, student registration is strictly an "
         "<b>administrative roster management function</b> (<code>src/admin/pages/AdminStudentsPage.jsx</code>, <code>src/services/studentsService.js</code>). "
         "Administrators register students by entering their Hall Ticket Number individually or by bulk-uploading Excel/CSV spreadsheets (<code>src/utils/studentImport.js</code>) "
         "powered by SheetJS (<code>xlsx</code>). This deliberate design prevents unauthorized non-college visitors from registering accounts.",
         "Administrators Only (Admin Panel -> Manage Students)",
         "Implemented (Admin-Managed)"),

        ("6.3 Student Authentication & Gated Portal",
         "Students access the portal at <code>/student/login</code> (<code>src/pages/StudentLoginPage.jsx</code>). The student enters ONLY their Hall Ticket Number (e.g. <code>24F41A3342</code>). "
         "The client calls the Supabase Edge Function <code>student-login</code> (<code>supabase/functions/student-login/index.ts</code>). The edge function validates the format, "
         "enforces rate limiting (10 attempts per 15 minutes per HT, 40 attempts per IP), queries the <code>public.students</code> table for an active row, derives an internal auth identity, "
         "and mints a one-time session token hash. The client exchanges this token via <code>supabase.auth.verifyOtp()</code> and validates access via the <code>current_student_profile()</code> RPC. "
         "All portal routes (<code>/</code>, <code>/events</code>, <code>/announcements</code>, etc.) are enclosed within <code>StudentProtectedRoute</code> (<code>src/components/StudentProtectedRoute.jsx</code>), "
         "instantly redirecting unauthenticated visitors to login.",
         "All Enrolled Students on Active College Roster",
         "Implemented"),

        ("6.4 Student Logout & Session Termination",
         "The main navigation bar (<code>src/components/Navbar.jsx</code>) dynamically renders an intuitive Sign-Out button whenever an active student session exists. "
         "Clicking Sign-Out triggers <code>studentLogout()</code> in <code>src/services/studentAuthService.js</code>, calling <code>studentSupabase.auth.signOut()</code>, "
         "clearing the isolated <code>sb-*-student-auth-token</code> key from browser localStorage, and redirecting the user to <code>/student/login</code>.",
         "Authenticated Students",
         "Implemented"),

        ("6.5 College Events Page & Multi-Faceted Filtering",
         "Located at <code>/events</code> (<code>src/pages/EventsPage.jsx</code>) and within the Campus Hub (<code>src/pages/CampusHubPage.jsx</code>). "
         "Provides comprehensive event exploration with real-time reactive filters: (1) Keyword Search across event titles, categories, venues, and descriptions; "
         "(2) Category Pills (All, Technical, Cultural, Sports, Workshops, Hackathons, Seminars, Club Events, Other); (3) Status Filters (Upcoming, Ongoing, Completed); "
         "(4) Date Horizon Filters (Today, This Week, This Month, Upcoming, Completed); and (5) Venue Select Dropdown. Event cards (<code>src/components/events/EventCard.jsx</code>) "
         "display high-impact category banners, date/time badges, venue tags, and status indicators.",
         "Authenticated Students & Administrators",
         "Implemented"),

        ("6.6 Event Details Page & Comprehensive Guidelines",
         "Located at <code>/events/:eventId</code> (<code>src/pages/EventDetailsPage.jsx</code>). Displays: (1) An expansive Hero Banner with event poster, title, category, and status badge; "
         "(2) 'About This Event' description; (3) Chronological Event Schedule timeline (<code>src/components/events/EventSchedule.jsx</code>); (4) Event Information card (Date, Time, Venue, Category, Status, Organizer); "
         "(5) Event Organizer card (Faculty Coordinator name, phone, and direct email link); (6) Participant Notice alerts (if any); (7) Official Event Website external link button; "
         "(8) Eligibility criteria list; (9) Comprehensive Rules & Guidelines; and (10) Related Events recommendation carousel.",
         "Authenticated Students & Administrators",
         "Implemented"),

        ("6.7 Announcements & Circulars Subsystem",
         "Located at <code>/announcements</code> (<code>src/pages/AnnouncementsPage.jsx</code>). Provides an official bulletin board for KEC circulars. Features include: "
         "(1) Priority-based Visual Badging: Urgent (Red), Important (Amber), Normal (Blue); (2) Academic Filters: Target Year (1st Year, 2nd Year, 3rd Year, 4th Year, All Years) "
         "and Semester (Semester 1, Semester 2, All Semesters); (3) Category-specific Date Schedules: Holiday dates, college reopening date, examination start/end dates, hall ticket release date, "
         "results expected date, circular issue date, and submission deadline; (4) Official document attachments (PDF download links); and (5) Archive filter toggle.",
         "Authenticated Students & Administrators",
         "Implemented"),

        ("6.8 Campus Updates & Distinguished Guests",
         "Located at <code>/campus-updates</code> (<code>src/pages/CampusUpdatesPage.jsx</code>). Documents academic milestones, guest lectures, and institutional updates. "
         "Displays event photos, date, category, full description, and detailed Guest Profile Cards featuring guest speaker names, designations, organizations, and guest portraits.",
         "Authenticated Students & Administrators",
         "Implemented"),

        ("6.9 Results & Winners Podium",
         "Located at <code>/results</code> (<code>src/pages/ResultsPage.jsx</code>). Celebrates student winners with: (1) Winners Podium (<code>src/components/results/ResultsPodium.jsx</code>) "
         "highlighting 1st Place (Winner), 2nd Place (Runner-up), and 3rd Place with student names, department affiliations, study years, and prize details; "
         "(2) Special Awards breakdown; and (3) Filter by Category, Academic Year, and Position.",
         "Authenticated Students & Administrators",
         "Implemented"),

        ("6.10 Media Gallery & Lightbox Viewer",
         "Located at <code>/gallery</code> (<code>src/pages/GalleryPage.jsx</code>) and <code>/gallery/:galleryId</code> (<code>GalleryAlbumPage.jsx</code>). "
         "Organizes photos into event-specific albums. Features an interactive full-screen Lightbox Modal (<code>src/components/gallery/GalleryLightbox.jsx</code>) "
         "with next/previous navigation, keyboard arrow support, high-resolution rendering, and photo captions.",
         "Authenticated Students & Administrators",
         "Implemented"),

        ("6.11 Event Posters & Supabase Storage",
         "Media files and event posters are uploaded and served via Supabase Storage bucket <code>gallery-images</code> (<code>supabase/schema.sql</code> line 535). "
         "The administrative form components (<code>src/admin/ui/ImageUploader.jsx</code>) provide direct file upload with live preview, URL input support, "
         "and RLS-enforced admin-only write permissions.",
         "Public Read / Admin Write",
         "Implemented"),

        ("6.12 Event QR Codes & Official Event Links",
         "Code Inspection Analysis: (1) <b>Official Event Links:</b> Fully implemented across the database (<code>official_link</code> column), admin form (<code>AdminEventFormPage.jsx</code>), "
         "and frontend UI (<code>EventDetailsPage.jsx</code>), rendering an 'Official Event Website' external button. (2) <b>QR Codes:</b> An SVG icon definition <code>qr</code> exists in "
         "<code>src/components/ui/Icon.jsx</code>, but dynamic generation/rendering of QR code graphics for event URLs or ticketing is not currently integrated into the user interface.",
         "Students & Admins",
         "Partially Implemented (Official Links: Implemented; Dynamic QR Graphics: Roadmap)"),

        ("6.13 Administrator Authentication & Role Authorization",
         "Located at <code>/admin/login</code> (<code>src/admin/pages/AdminLoginPage.jsx</code>). Administrators authenticate with their institutional email and password. "
         "The authentication context (<code>src/admin/context/AuthContext.jsx</code>) validates the session against Supabase Auth, queries <code>public.profiles</code> where <code>id = auth.uid()</code>, "
         "and strictly verifies that <code>role === 'admin'</code>. If a user without admin privileges signs in, the session is immediately invalidated. Protected by <code>AdminProtectedRoute.jsx</code>.",
         "Authorized College Administrators Only",
         "Implemented"),

        ("6.14 Administrator Dashboard & System Overview",
         "Located at <code>/admin/dashboard</code> (<code>src/admin/pages/AdminDashboardPage.jsx</code>). Renders: (1) Real-time Metric Cards: Total Events, Upcoming Events, Total Clubs, "
         "Total Announcements, Campus Updates, Results, Gallery Photos, and New Unread Messages; (2) Quick Action Lists displaying the latest 5 records for Events, Announcements, "
         "Updates, and Results with direct links to manage them.",
         "Administrators Only",
         "Implemented"),

        ("6.15 Contact Information & Enquiry Management",
         "Public visitors and students can submit enquiries via the contact form at <code>/contact</code> (<code>src/components/contact/ContactForm.jsx</code>). "
         "Enquiries are validated and inserted into the <code>public.contacts</code> table. Administrators view and manage these messages at <code>/admin/contacts</code> (<code>AdminContactsPage.jsx</code>), "
         "with unread badges, full message viewers, and delete controls.",
         "Public Insert / Admin Management",
         "Implemented"),

        ("6.16 Dynamic Website Settings & Social Links",
         "Located at <code>/admin/settings</code> (<code>src/admin/pages/AdminSettingsPage.jsx</code>). Allows administrators to modify the college address, official email, "
         "contact phone number, official WhatsApp number, official Instagram URL, and official college website (<code>https://kec.ac.in/</code>) stored in a singleton database row (<code>public.site_settings</code>). "
         "Changes propagate immediately across the website without code redeployment.",
         "Administrators Only",
         "Implemented"),

        ("6.17 Logged-In User Count Status",
         "Code Inspection Analysis: The Admin Dashboard displays counts of stored database content (Total Events, Clubs, Announcements, Messages) and the Manage Students module displays the "
         "Total Registered Students roster count. A live real-time websocket concurrent active user counter is not implemented in the application.",
         "Administrators Only",
         "Verified: DB Counts Implemented; Real-time Session Counter Not Implemented"),

        ("6.18 Responsive UI & Accessibility",
         "Engineered with Tailwind CSS v4. Features fluid responsive layouts for mobile, tablet, and desktop screens, full touch-friendly mobile navigation drawers, "
         "accessible ARIA labels, semantic HTML, and high contrast typography.",
         "All Users",
         "Implemented"),

        ("6.19 Form Validation & Error Handling",
         "Both student and admin forms enforce rigorous validation. Includes client-side regex format checking for Hall Ticket numbers (<code>^[A-Z0-9]{3,32}$</code>), phone numbers, "
         "and email addresses; min-length checks; error alerts; toast notifications (<code>src/admin/ui/Toast.jsx</code>); and database check constraints preventing invalid date intervals.",
         "All Users",
         "Implemented")
    ]

    for title, desc, access, status in features_detail:
        story.append(Paragraph(f"<b>{title}</b>", styles['SubHeading']))
        story.append(Paragraph(desc, styles['ReportBody']))
        meta_p = f"<b>Access Level:</b> {access} &nbsp;|&nbsp; <b>Status:</b> <font color='#1E40AF'><b>{status}</b></font>"
        story.append(Paragraph(meta_p, styles['ReportBodyIndent']))
        story.append(Spacer(1, 4))

    # Feature Verification Summary Table
    story.append(Spacer(1, 8))
    story.append(Paragraph("<b>Table 6.1: Comprehensive Feature Verification Matrix</b>", styles['SubHeading']))
    
    table_headers = [
        Paragraph("Feature Module", styles['TblHeader']),
        Paragraph("Implementation Status", styles['TblHeader']),
        Paragraph("Target Audience / Role", styles['TblHeader']),
        Paragraph("Primary Source Code Files", styles['TblHeader'])
    ]
    
    matrix_rows = [
        table_headers,
        [Paragraph("Home Page Showcase", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("Students / Admins", styles['TblCell']), Paragraph("src/pages/Home.jsx", styles['TblCell'])],
        [Paragraph("Student Gate & Auth", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("Enrolled Students", styles['TblCell']), Paragraph("StudentLoginPage.jsx, student-login Edge Fn", styles['TblCell'])],
        [Paragraph("Student Self-Registration", styles['TblCellBold']), Paragraph("Deliberately Omitted (Admin-Only Roster)", styles['TblCell']), Paragraph("Administrators", styles['TblCell']), Paragraph("ADMIN_SETUP.md, AdminStudentsPage.jsx", styles['TblCell'])],
        [Paragraph("Events Directory & Filters", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("Students / Admins", styles['TblCell']), Paragraph("EventsPage.jsx, eventFilters.js", styles['TblCell'])],
        [Paragraph("Event Details & Rules", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("Students / Admins", styles['TblCell']), Paragraph("EventDetailsPage.jsx, EventSchedule.jsx", styles['TblCell'])],
        [Paragraph("Campus Hub (Events+Clubs)", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("Students / Admins", styles['TblCell']), Paragraph("CampusHubPage.jsx", styles['TblCell'])],
        [Paragraph("Announcements Subsystem", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("Students / Admins", styles['TblCell']), Paragraph("AnnouncementsPage.jsx, schema.sql", styles['TblCell'])],
        [Paragraph("Campus Updates (Guests)", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("Students / Admins", styles['TblCell']), Paragraph("CampusUpdatesPage.jsx", styles['TblCell'])],
        [Paragraph("Results & Winners Podium", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("Students / Admins", styles['TblCell']), Paragraph("ResultsPage.jsx, ResultsPodium.jsx", styles['TblCell'])],
        [Paragraph("Media Gallery & Lightbox", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("Students / Admins", styles['TblCell']), Paragraph("GalleryPage.jsx, GalleryLightbox.jsx", styles['TblCell'])],
        [Paragraph("Event Posters / Uploads", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("Administrators", styles['TblCell']), Paragraph("ImageUploader.jsx, gallery-images S3", styles['TblCell'])],
        [Paragraph("Official Event Link", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("Students / Admins", styles['TblCell']), Paragraph("EventDetailsHero.jsx, AdminEventFormPage.jsx", styles['TblCell'])],
        [Paragraph("Event QR Codes", styles['TblCellBold']), Paragraph("Partially Implemented (Icon present, generator roadmap)", styles['TblCell']), Paragraph("Students / Admins", styles['TblCell']), Paragraph("Icon.jsx (line 97)", styles['TblCell'])],
        [Paragraph("Admin Login & Gate", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("College Administrators", styles['TblCell']), Paragraph("AdminLoginPage.jsx, AuthContext.jsx", styles['TblCell'])],
        [Paragraph("Admin CMS Dashboard", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("College Administrators", styles['TblCell']), Paragraph("AdminDashboardPage.jsx", styles['TblCell'])],
        [Paragraph("Roster Excel Bulk Import", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("College Administrators", styles['TblCell']), Paragraph("AdminStudentsPage.jsx, studentImport.js", styles['TblCell'])],
        [Paragraph("Site Settings & Contact CMS", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("College Administrators", styles['TblCell']), Paragraph("AdminSettingsPage.jsx, site_settings", styles['TblCell'])],
        [Paragraph("Logged-in Live User Count", styles['TblCellBold']), Paragraph("Not Implemented (DB Counts Implemented)", styles['TblCell']), Paragraph("Administrators", styles['TblCell']), Paragraph("AdminDashboardPage.jsx", styles['TblCell'])],
        [Paragraph("Public Contact Enquiry Form", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("Public / Students", styles['TblCell']), Paragraph("ContactForm.jsx, contacts table", styles['TblCell'])],
        [Paragraph("Responsive Mobile Layout", styles['TblCellBold']), Paragraph("Verified Implemented", styles['TblCell']), Paragraph("All Users", styles['TblCell']), Paragraph("Navbar.jsx, index.css, Tailwind v4", styles['TblCell'])],
    ]
    
    t_feat = Table(matrix_rows, colWidths=[120, 125, 110, 160])
    t_feat.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#1E3A8A")),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#CBD5E1")),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor("#F8FAFC")]),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(t_feat)
    story.append(PageBreak())

    # =========================================================================
    # SECTION 7: TECHNOLOGIES USED
    # =========================================================================
    story.append(Paragraph("7. Technologies Used", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "The project strictly utilizes modern, industry-standard technologies verified directly from <code>package.json</code>, "
        "configuration files, and Supabase cloud manifests. No hypothetical or unverified libraries are documented.",
        styles['ReportBody']
    ))
    
    tech_categories = [
        ("7.1 Frontend Architecture & Libraries", [
            ("React (v19.3.0):", "The core user interface library. Utilizes concurrent rendering, modern functional components, state hooks, and Suspense for asynchronous route code-splitting."),
            ("React DOM (v19.3.0):", "Underlying DOM rendering engine for the React single-page application."),
            ("React Router DOM (v7.18.3):", "Client-side declarative routing system managing all nested public, protected student, and administrative CMS routes."),
            ("Tailwind CSS (v4.3.3):", "Utility-first modern CSS framework providing lightning-fast JIT styling, dark brand palettes, fluid responsive grids, and micro-animations."),
            ("@tailwindcss/vite (v4.3.3):", "Official Vite plugin integrating Tailwind v4 directly into the build pipeline without separate PostCSS configuration."),
            ("SheetJS / xlsx (v0.20.3):", "Enterprise-grade spreadsheet parser running entirely client-side in the browser to parse Excel (.xlsx, .xls) and CSV rosters for bulk student onboarding.")
        ]),
        ("7.2 Build Tooling & Environment", [
            ("Vite (v8.3.0):", "Next-generation frontend build tool providing instantaneous Hot Module Replacement (HMR) during development and optimized Rollup bundling for production."),
            ("@vitejs/plugin-react (v6.1.1):", "Official Vite plugin enabling Babel/Fast Refresh transformations for React 19 JSX.")
        ]),
        ("7.3 Backend, Database & Cloud Infrastructure", [
            ("Supabase Cloud Platform:", "Complete serverless backend platform hosting the relational database, authentication engine, storage buckets, and serverless edge functions."),
            ("PostgreSQL 15+ Relational Database:", "Enterprise relational database with ACID compliance, JSONB document storage, foreign key cascades, and check constraints."),
            ("Row Level Security (RLS):", "Kernel-level database authorization enforcing fine-grained read and write permissions on every table based on JWT identity."),
            ("Supabase GoTrue Auth:", "Authentication microservice handling administrative passwords, user metadata, and MagicLink OTP token generation."),
            ("Supabase Storage:", "S3-compatible object storage hosting public gallery images and event posters in the <code>gallery-images</code> bucket."),
            ("Supabase Edge Functions (Deno runtime, TypeScript):", "Serverless edge functions (<code>student-login</code>, <code>site-config</code>) handling rate-limited student token minting and config caching.")
        ]),
        ("7.4 Client SDK & Automation Tools", [
            ("@supabase/supabase-js (v2.116.0):", "Official JavaScript isomorphic client library managing API requests, auth state persistence, RPC calls, and real-time events."),
            ("Node.js (v24.13.0) & npm (v11.11.1):", "Runtime environment and package manager supporting project execution and script tooling."),
            ("Playwright & Headless Chromium:", "Automated browser testing and verification suite used to inspect live application behavior and capture genuine UI screenshots.")
        ])
    ]

    for cat_title, items in tech_categories:
        story.append(Paragraph(f"<b>{cat_title}</b>", styles['SubHeading']))
        for name, desc in items:
            story.append(Paragraph(f"• <b>{name}</b> {desc}", styles['BulletText']))
        story.append(Spacer(1, 4))

    # Tech Stack Summary Table
    story.append(Spacer(1, 6))
    tech_table_rows = [
        [Paragraph("Category", styles['TblHeader']), Paragraph("Technology / Library", styles['TblHeader']), Paragraph("Verified Version", styles['TblHeader']), Paragraph("Functional Role in Project", styles['TblHeader'])],
        [Paragraph("Frontend UI", styles['TblCellBold']), Paragraph("React", styles['TblCell']), Paragraph("19.3.0", styles['TblCell']), Paragraph("Component UI rendering & state management", styles['TblCell'])],
        [Paragraph("Client Routing", styles['TblCellBold']), Paragraph("React Router DOM", styles['TblCell']), Paragraph("7.18.3", styles['TblCell']), Paragraph("Declarative route gating and navigation", styles['TblCell'])],
        [Paragraph("Styling Engine", styles['TblCellBold']), Paragraph("Tailwind CSS", styles['TblCell']), Paragraph("4.3.3", styles['TblCell']), Paragraph("Responsive styling and design system", styles['TblCell'])],
        [Paragraph("Build Engine", styles['TblCellBold']), Paragraph("Vite", styles['TblCell']), Paragraph("8.3.0", styles['TblCell']), Paragraph("Dev server and production bundler", styles['TblCell'])],
        [Paragraph("Spreadsheet Tool", styles['TblCellBold']), Paragraph("SheetJS (xlsx)", styles['TblCell']), Paragraph("0.20.3", styles['TblCell']), Paragraph("Client-side roster Excel/CSV ingestion", styles['TblCell'])],
        [Paragraph("Database Engine", styles['TblCellBold']), Paragraph("PostgreSQL", styles['TblCell']), Paragraph("15+ (Supabase)", styles['TblCell']), Paragraph("Relational data, triggers, check constraints", styles['TblCell'])],
        [Paragraph("Authorization", styles['TblCellBold']), Paragraph("Row Level Security", styles['TblCell']), Paragraph("Native PG Engine", styles['TblCell']), Paragraph("Table-level access control & role enforcement", styles['TblCell'])],
        [Paragraph("Serverless Logic", styles['TblCellBold']), Paragraph("Supabase Edge Functions", styles['TblCell']), Paragraph("Deno / TS", styles['TblCell']), Paragraph("Rate-limited student authentication service", styles['TblCell'])],
        [Paragraph("Object Storage", styles['TblCellBold']), Paragraph("Supabase Storage", styles['TblCell']), Paragraph("S3 API", styles['TblCell']), Paragraph("Event poster and gallery image asset storage", styles['TblCell'])],
        [Paragraph("Client SDK", styles['TblCellBold']), Paragraph("@supabase/supabase-js", styles['TblCell']), Paragraph("2.116.0", styles['TblCell']), Paragraph("Database operations, auth, and RPC invocation", styles['TblCell'])],
    ]
    t_tech = Table(tech_table_rows, colWidths=[95, 125, 95, 200])
    t_tech.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#1E3A8A")),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#CBD5E1")),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor("#F8FAFC")]),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(t_tech)
    story.append(PageBreak())

    # =========================================================================
    # SECTION 8: SYSTEM ARCHITECTURE
    # =========================================================================
    story.append(Paragraph("8. System Architecture", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "The KEC College Events Website is architected as a modern, decoupled, <b>Multi-Tier Client-Cloud Serverless Application</b>. "
        "The system completely eliminates traditional dedicated server maintenance, virtual machine patching, and manual database scaling "
        "by utilizing managed cloud primitives and declarative security policies.",
        styles['ReportBody']
    ))

    arch_diag_path = os.path.join(IMG_DIR, "system_architecture_diagram.png")
    if os.path.exists(arch_diag_path):
        story.append(KeepTogether([
            Image(arch_diag_path, width=490, height=294),
            Paragraph("Figure 8.1: KEC College Events Portal — Multi-Tier System Architecture Diagram", styles['ImgCaption'])
        ]))

    story.append(Paragraph("<b>8.1 Tiered Layer Breakdown</b>", styles['SubHeading']))
    
    tiers = [
        ("Tier 1: Presentation & Client Application Layer (Frontend)",
         "The user interface runs entirely in the client browser as a React 19 Single Page Application (SPA). It is compiled into highly optimized, "
         "statically served ES modules by Vite. Key features include client-side routing via React Router v7, route-level code splitting using "
         "<code>React.lazy()</code> and <code>Suspense</code> (splitting the heavy Admin CMS out of the initial student bundle), and reactive state contexts. "
         "Crucially, the frontend instantiates <b>two isolated Supabase client instances</b> (<code>src/lib/supabase.js</code>): "
         "<code>supabase</code> (storing the admin session under standard keys) and <code>studentSupabase</code> (storing the student session under an isolated "
         "storage key <code>sb-*-student-auth-token</code>). This isolation guarantees that an administrator and a student can operate on the same computer without "
         "session collisions or cross-contamination."),
        
        ("Tier 2: Gateway & Serverless Business Logic Layer",
         "The gateway layer consists of two serverless subsystems: (1) <b>Supabase Edge Functions</b> running on the distributed Deno runtime. "
         "The <code>student-login</code> edge function acts as a secure, privileged intermediary between the unauthenticated browser and the database. "
         "It enforces rate limits, queries the private student roster using the service role key, and generates single-use session token hashes without "
         "exposing the raw roster or private keys to the client. (2) <b>PostgREST Gateway</b> which exposes a high-performance RESTful API directly over "
         "the PostgreSQL database, validating JWT tokens and mapping user identity directly to SQL session contexts."),
        
        ("Tier 3: Cloud Data, Storage & Security Engine Layer",
         "The foundational layer is Supabase Cloud's PostgreSQL 15+ database. Unlike traditional applications where security logic resides in Node.js "
         "or Python middleware, here authorization is enforced directly at the data layer via <b>Row Level Security (RLS)</b>. "
         "Every SQL query is evaluated against RLS policies, ensuring that public users can only read approved records, students can only access their own profile, "
         "and write operations are strictly restricted to verified administrators via the <code>is_admin()</code> SECURITY DEFINER stored procedure. "
         "Static assets are stored in the S3-compatible <code>gallery-images</code> bucket.")
    ]

    for title, desc in tiers:
        story.append(Paragraph(f"<b>{title}</b>", styles['SubHeading']))
        story.append(Paragraph(desc, styles['ReportBody']))
        story.append(Spacer(1, 4))

    story.append(Paragraph("<b>8.2 Data Flow Pathways</b>", styles['SubHeading']))
    story.append(Paragraph(
        "1. <b>Public Visitor Flow:</b> Unauthenticated visitors attempting to reach any public college page are caught by <code>StudentProtectedRoute</code> "
        "and immediately redirected to <code>/student/login</code>. The only ungated public actions are viewing the login screens and submitting an enquiry on the contact form.<br/>"
        "2. <b>Student Portal Flow:</b> A student enters their Hall Ticket Number -> <code>student-login</code> Edge Function checks roster and rate limits -> "
        "Mints token hash -> Client verifies token -> Session saved in student storage -> <code>current_student_profile()</code> loads student metadata -> "
        "Gated pages unlock -> Content fetched over HTTPS using standard anon key through PostgREST.<br/>"
        "3. <b>Administrator CMS Flow:</b> Admin signs in at <code>/admin/login</code> with email + password -> GoTrue issues JWT -> AuthContext checks <code>role = 'admin'</code> "
        "in <code>public.profiles</code> -> <code>AdminProtectedRoute</code> unlocks CMS -> All CRUD requests carry admin JWT -> PostgreSQL RLS grants write access via <code>is_admin()</code>.",
        styles['ReportBodyIndent']
    ))

    story.append(PageBreak())
    return story
