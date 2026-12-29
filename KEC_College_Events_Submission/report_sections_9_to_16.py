import os
from reportlab.lib import colors
from reportlab.platypus import Paragraph, Spacer, Table, TableStyle, Image, KeepTogether, PageBreak, HRFlowable

IMG_DIR = r"D:\College Event\KEC_College_Events_Submission\screenshots"

def build_sections_9_to_16(styles):
    story = []

    # =========================================================================
    # SECTION 9: MODULE DESCRIPTION
    # =========================================================================
    story.append(Paragraph("9. Module Description", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "The application is structured into four distinct, highly cohesive functional modules: "
        "(1) Student-Gated Public Portal, (2) Administrative Content Management System (CMS), "
        "(3) Authentication & Security Subsystem, and (4) Real-Time Configuration Subsystem. "
        "Each module addresses specific institutional workflows.",
        styles['ReportBody']
    ))

    modules = [
        ("9.1 Student-Gated Portal Module (Public Facing)", [
            ("Home & Institutional Showcase (/):", "Presents the college's public face, campus photography, event countdown timer, latest circulars, and quick navigation. Serves as the centralized dashboard for authenticated students."),
            ("Campus Hub (/campus-hub):", "A unified browsing interface combining Events and Student Clubs into a single segmented view with real-time reactive search, category filtering, and status filters."),
            ("Events Explorer (/events & /events/:eventId):", "Comprehensive event catalog with multi-dimensional filtering (Category, Date range, Status, Venue). The detail view breaks down event schedules into timed agendas, lists rules and eligibility, and provides faculty coordinator contact information."),
            ("Announcements & Circulars (/announcements):", "Official digital notice board featuring priority badges (Urgent, Important, Normal), academic year/semester filters, category-specific date milestones, and downloadable official circular attachments."),
            ("Campus Updates (/campus-updates):", "Chronological record of guest lectures, workshops, and dignitary visits featuring guest profiles, speaker designations, and lecture summaries."),
            ("Results & Winners Podium (/results):", "Digital hall of fame recognizing student achievements, podium standings (1st, 2nd, 3rd place), cash awards, and department affiliations."),
            ("Media Gallery (/gallery & /gallery/:galleryId):", "Event photo archive categorized into albums with an interactive, touch-friendly, full-screen Lightbox viewer."),
            ("Institutional Contact (/contact):", "Provides verified college address, interactive location map, official contact numbers, and a direct enquiry submission form with validation.")
        ]),
        ("9.2 Administrative CMS Module (/admin/*)", [
            ("Admin Dashboard (/admin/dashboard):", "Executive command center rendering 8 real-time metric cards (Total Events, Upcoming Events, Total Clubs, Announcements, Campus Updates, Results, Gallery Photos, Unread Messages) and quick-action recent lists."),
            ("Event Management (/admin/events):", "Full CRUD interface allowing administrators to create, edit, publish, schedule, and delete events, configure eligibility, rules, and upload posters."),
            ("Announcements Management (/admin/announcements):", "Form interface to draft and publish circulars, configure priority urgency, assign academic year/semester targets, set auto-expiry dates, and define examination or holiday date schedules."),
            ("Student Roster Management (/admin/students):", "Roster control center enabling administrators to view total registered students, add individual Hall Ticket Numbers, search students, delete students to revoke access, and bulk import Excel/CSV rosters."),
            ("Campus Updates & Results Management:", "Dedicated forms to record dignitary sessions, guest bios, competition winners, and special recognitions."),
            ("Gallery Album & Photo CMS (/admin/gallery):", "Administrative media manager supporting multi-photo uploads to Supabase Storage, album creation, and featured photo selection."),
            ("Contact Enquiries Manager (/admin/contacts):", "Inbox for public contact form submissions, allowing administrators to review messages, track read/unread status, and purge resolved enquiries."),
            ("Website Settings CMS (/admin/settings):", "Live configuration editor managing college contact numbers, official WhatsApp link, address, official website URL, and Instagram handle without code modification.")
        ]),
        ("9.3 Authentication & Authorization Subsystem", [
            ("Student Gate (StudentProtectedRoute):", "Enforces access control on all client-side routes, blocking unauthenticated traffic and verifying active status on every render."),
            ("Serverless Student Login (student-login Edge Function):", "Deno-based edge function enforcing brute-force rate limits, checking the private roster, and minting one-time magiclink tokens."),
            ("Admin Security Gate (AdminProtectedRoute):", "Validates admin sessions and queries public.profiles to verify that role === 'admin' before granting CMS access.")
        ]),
        ("9.4 Real-Time Site Configuration Subsystem", [
            ("SiteConfigContext (src/context/SiteConfigContext.jsx):", "Global React context that fetches public.site_settings on initialization, sanitizing phone numbers into clickable tel: links, WhatsApp links, and verified absolute URLs across the website.")
        ])
    ]

    for mod_title, sub_items in modules:
        story.append(Paragraph(f"<b>{mod_title}</b>", styles['SubHeading']))
        for name, desc in sub_items:
            story.append(Paragraph(f"• <b>{name}</b> {desc}", styles['BulletText']))
        story.append(Spacer(1, 4))

    story.append(PageBreak())

    # =========================================================================
    # SECTION 10: DATABASE DOCUMENTATION
    # =========================================================================
    story.append(Paragraph("10. Database Documentation", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "The application's backend is powered by <b>PostgreSQL 15+ hosted on Supabase Cloud</b> (Project Reference: <code>szirngbampnjwndpcvec</code>). "
        "The relational schema encompasses 13 tables, custom PostgreSQL functions, triggers, and comprehensive Row Level Security (RLS) policies. "
        "All data integrity, audit timestamps, and security constraints are enforced at the database level.",
        styles['ReportBody']
    ))

    # Relational Schema Specification
    tables_spec = [
        ("1. clubs", "Stores student clubs and communities.", [
            ("id (text, PK)", "Unique slug/identifier (e.g. 'coding-club', 'cultural-club')"),
            ("name (text, NOT NULL)", "Official club name"),
            ("category (text, NOT NULL)", "Category: Technical, Cultural, Sports, Social, etc."),
            ("coordinator (text)", "Faculty coordinator name"),
            ("department (text)", "Associated academic department"),
            ("activities (jsonb)", "List of standard activities (default '[]')"),
            ("created_at / updated_at", "Timestamps managed by trg_clubs_updated_at")
        ]),
        ("2. events", "Primary events directory table.", [
            ("id (text, PK)", "Unique event identifier (e.g. 'kec-hackathon')"),
            ("title (text, NOT NULL)", "Event title"),
            ("category (text, NOT NULL)", "Technical, Cultural, Sports, Workshops, Hackathons, etc."),
            ("date / date_iso (text)", "Display date string and ISO string (YYYY-MM-DD) for sorting"),
            ("time / venue (text)", "Time interval and physical campus venue"),
            ("status (text)", "Status: Upcoming, Ongoing, Completed"),
            ("organizer / coordinator", "Organizing body and faculty lead details"),
            ("schedule (jsonb)", "Array of agenda items [{time, activity, speaker}]"),
            ("eligibility / rules (jsonb)", "Arrays of eligibility rules and guidelines"),
            ("official_link (text)", "External registration link or official webpage URL"),
            ("club_id (text, FK)", "References public.clubs(id) ON DELETE SET NULL")
        ]),
        ("3. announcements", "Official circulars and academic notices.", [
            ("id (text, PK)", "Unique notice slug"),
            ("title (text, NOT NULL)", "Notice title"),
            ("category (text, NOT NULL)", "Academic, Examination, Holiday, General, Clubs"),
            ("priority (text, NOT NULL)", "Urgency: Normal, Important, Urgent (CHECK constraint)"),
            ("applicable_year (text)", "Filter: 1st Year, 2nd Year, 3rd Year, 4th Year, All Years"),
            ("applicable_semester (text)", "Filter: Semester 1, Semester 2, All Semesters, Not Applicable"),
            ("is_published (boolean)", "Visibility toggle (default true)"),
            ("document_url (text)", "Supabase storage URL for official PDF attachments"),
            ("holiday_start/end_date (date)", "Holiday intervals with chronological CHECK constraint"),
            ("college_reopening_date (date)", "Reopening milestone date"),
            ("exam_start/end_date (date)", "Examination intervals with chronological CHECK constraint")
        ]),
        ("4. results", "Competition winners, runners-up, and awards.", [
            ("id (text, PK)", "Unique result identifier"),
            ("event_id (text, FK)", "References public.events(id) ON DELETE SET NULL"),
            ("event_name (text, NOT NULL)", "Name of the completed event"),
            ("winner / runner_up / third_place", "Names of 1st, 2nd, and 3rd place winners"),
            ("winner_department / winner_year", "Department and study year of 1st place champion"),
            ("winner_image / runner_up_image", "Photos of winners"),
            ("prize (text)", "Cash prize or award details"),
            ("special_awards (jsonb)", "List of special recognitions [{title, name}]")
        ]),
        ("5. gallery_albums & gallery_photos", "Photo galleries and event albums.", [
            ("gallery_albums.id (text, PK)", "Album identifier referencing event_id"),
            ("gallery_photos.id (text, PK)", "Photo identifier"),
            ("gallery_photos.album_id (text, FK)", "References public.gallery_albums(id) ON DELETE CASCADE"),
            ("image / thumbnail (text)", "Supabase storage public URLs for high-res photo and thumbnail"),
            ("caption (text)", "Photo description and participant tags")
        ]),
        ("6. students", "Official college student roster (Admin managed).", [
            ("id (uuid, PK)", "Default gen_random_uuid()"),
            ("hall_ticket_no (text, UNIQUE)", "Unique uppercase Hall Ticket Number (e.g. '24F41A3342')"),
            ("email (text, UNIQUE)", "Internal Auth email identity (lowercased)"),
            ("full_name (text)", "Student's registered full name"),
            ("department / year (text)", "Academic department and year of study"),
            ("is_active (boolean, NOT NULL)", "Access control flag (default true; false revokes site access)"),
            ("created_at / updated_at", "Timestamps managed by trg_students_updated_at")
        ]),
        ("7. student_login_attempts", "Security rate limiting audit table.", [
            ("id (bigint, PK)", "Generated always as identity"),
            ("hall_ticket_no (text)", "Hall Ticket attempted"),
            ("ip (text)", "Client IP address from x-forwarded-for header"),
            ("created_at (timestamptz)", "Timestamp of attempt (used for 15-minute sliding window checks)")
        ]),
        ("8. profiles", "Admin user role management table.", [
            ("id (uuid, PK)", "References auth.users(id) ON DELETE CASCADE"),
            ("full_name (text)", "Admin user's display name"),
            ("role (text, NOT NULL)", "Role check: 'user' or 'admin' (Admin CMS requires role = 'admin')")
        ]),
        ("9. site_settings", "Singleton institutional website configuration.", [
            ("id (boolean, PK, CHECK id)", "Singleton primary key guaranteeing exactly one row (id = true)"),
            ("address (text)", "Official college address"),
            ("email (text)", "Official college events email"),
            ("contact_number (text)", "Primary phone number"),
            ("whatsapp_number (text)", "Official WhatsApp contact number"),
            ("instagram_url / website_url", "Official social media URL and college website URL")
        ]),
        ("10. contacts", "Public visitor contact enquiries inbox.", [
            ("id (uuid, PK)", "Default gen_random_uuid()"),
            ("name / email / subject (text)", "Visitor contact details"),
            ("message (text)", "Enquiry message body"),
            ("status (text, NOT NULL)", "Status check: 'unread' or 'read' (default 'unread')")
        ]),
        ("11. campus_updates", "Dignitary lectures and guest profiles.", [
            ("id (text, PK)", "Update slug"),
            ("title (text, NOT NULL)", "Update title"),
            ("guest_name / designation / org", "Distinguished guest speaker profile metadata"),
            ("guest_image_url (text)", "Portrait photo URL of guest"),
            ("is_published (boolean)", "Publication status toggle")
        ]),
        ("12. upcoming_activities", "Homepage live countdown activity banner.", [
            ("id (text, PK)", "Activity identifier"),
            ("title / description (text)", "Activity metadata"),
            ("start_at / end_at (timestamptz)", "Timestamps with CHECK (end_at > start_at)"),
            ("website_url (text)", "Official external registration link"),
            ("is_published (boolean)", "Publication toggle; Realtime replication enabled")
        ])
    ]

    for tbl_name, tbl_desc, cols in tables_spec:
        story.append(Paragraph(f"<b>Table: public.{tbl_name}</b> — <i>{tbl_desc}</i>", styles['SubSubHeading']))
        col_rows = [[Paragraph("Column / Constraint", styles['TblHeader']), Paragraph("Description & Rules", styles['TblHeader'])]]
        for cname, cdesc in cols:
            col_rows.append([Paragraph(cname, styles['TblCellBold']), Paragraph(cdesc, styles['TblCell'])])
        t_col = Table(col_rows, colWidths=[180, 335])
        t_col.setStyle(TableStyle([
            ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#1E3A8A")),
            ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#CBD5E1")),
            ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor("#F8FAFC")]),
            ('TOPPADDING', (0,0), (-1,-1), 3),
            ('BOTTOMPADDING', (0,0), (-1,-1), 3),
            ('LEFTPADDING', (0,0), (-1,-1), 6),
            ('RIGHTPADDING', (0,0), (-1,-1), 6),
        ]))
        story.append(t_col)
        story.append(Spacer(1, 6))

    # Row Level Security Policies
    story.append(Spacer(1, 8))
    story.append(Paragraph("<b>10.2 Row Level Security (RLS) Policy Specifications</b>", styles['SubHeading']))
    story.append(Paragraph(
        "Row Level Security is enabled on every table in the database. Below is the verified policy matrix governing all operations:",
        styles['ReportBody']
    ))
    
    rls_rows = [
        [Paragraph("Target Table", styles['TblHeader']), Paragraph("Select Policy (Read)", styles['TblHeader']), Paragraph("Insert / Update / Delete Policy (Write)", styles['TblHeader'])],
        [Paragraph("public.clubs", styles['TblCellBold']), Paragraph("Public Read (anon, authenticated) using (true)", styles['TblCell']), Paragraph("Admin Only: authenticated with check (is_admin())", styles['TblCell'])],
        [Paragraph("public.events", styles['TblCellBold']), Paragraph("Public Read (anon, authenticated) using (true)", styles['TblCell']), Paragraph("Admin Only: authenticated with check (is_admin())", styles['TblCell'])],
        [Paragraph("public.announcements", styles['TblCellBold']), Paragraph("Public: using (is_published = true)<br/>Admin: using (is_admin())", styles['TblCell']), Paragraph("Admin Only: authenticated with check (is_admin())", styles['TblCell'])],
        [Paragraph("public.results", styles['TblCellBold']), Paragraph("Public Read (anon, authenticated) using (true)", styles['TblCell']), Paragraph("Admin Only: authenticated with check (is_admin())", styles['TblCell'])],
        [Paragraph("public.gallery_albums", styles['TblCellBold']), Paragraph("Public Read (anon, authenticated) using (true)", styles['TblCell']), Paragraph("Admin Only: authenticated with check (is_admin())", styles['TblCell'])],
        [Paragraph("public.gallery_photos", styles['TblCellBold']), Paragraph("Public Read (anon, authenticated) using (true)", styles['TblCell']), Paragraph("Admin Only: authenticated with check (is_admin())", styles['TblCell'])],
        [Paragraph("public.contacts", styles['TblCellBold']), Paragraph("Admin Only: using (is_admin())<br/>(Public denied SELECT)", styles['TblCell']), Paragraph("Insert: Public (anon, authenticated) check (true)<br/>Update/Delete: Admin Only", styles['TblCell'])],
        [Paragraph("public.campus_updates", styles['TblCellBold']), Paragraph("Public: using (is_published = true)<br/>Admin: using (is_admin())", styles['TblCell']), Paragraph("Admin Only: authenticated with check (is_admin())", styles['TblCell'])],
        [Paragraph("public.students", styles['TblCellBold']), Paragraph("Admin Only: using (is_admin())<br/>(Roster hidden from browser)", styles['TblCell']), Paragraph("Admin Only: authenticated with check (is_admin())", styles['TblCell'])],
        [Paragraph("public.student_login_attempts", styles['TblCellBold']), Paragraph("No Client Policies (Service Role Only)", styles['TblCell']), Paragraph("No Client Policies (Edge Function Service Role Only)", styles['TblCell'])],
        [Paragraph("public.profiles", styles['TblCellBold']), Paragraph("Users read own profile (auth.uid() = id)", styles['TblCell']), Paragraph("Admin Only: authenticated with check (is_admin())", styles['TblCell'])],
        [Paragraph("public.site_settings", styles['TblCellBold']), Paragraph("Public Read (anon, authenticated) using (true)", styles['TblCell']), Paragraph("Admin Only: authenticated with check (is_admin())", styles['TblCell'])],
        [Paragraph("storage.objects (gallery-images)", styles['TblCellBold']), Paragraph("Public Read (bucket is public = true)", styles['TblCell']), Paragraph("Admin Only: bucket_id = 'gallery-images' AND is_admin()", styles['TblCell'])],
    ]
    t_rls = Table(rls_rows, colWidths=[120, 195, 200])
    t_rls.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#1E3A8A")),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#CBD5E1")),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor("#F8FAFC")]),
        ('TOPPADDING', (0,0), (-1,-1), 3.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3.5),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(t_rls)
    story.append(Spacer(1, 8))

    # Stored Procedures
    story.append(Paragraph("<b>10.3 Stored Procedures & Database Functions</b>", styles['SubHeading']))
    procs = [
        ("is_admin() RETURNS boolean (SECURITY DEFINER)", 
         "Checks if the currently executing authenticated user (auth.uid()) possesses a corresponding row in public.profiles with role = 'admin'. "
         "Acts as the single authorization gate across all administrative RLS policies."),
        ("is_active_student() RETURNS boolean (SECURITY DEFINER)",
         "Validates whether the calling auth user's JWT email matches an active student on the public.students roster (is_active = true)."),
        ("current_student_profile() RETURNS jsonb (SECURITY DEFINER)",
         "Returns the caller's own roster row (full_name, email, hall_ticket_no, department, year). Guarantees that students can never inspect peer records."),
        ("set_updated_at() RETURNS trigger",
         "Automatically updates the updated_at column to now() on any row modification across all content tables."),
        ("handle_new_user() RETURNS trigger",
         "Automatically provisions a profile row (role 'user') whenever a new account is registered in auth.users.")
    ]
    for p_sig, p_desc in procs:
        story.append(Paragraph(f"• <b><code>{p_sig}</code>:</b> {p_desc}", styles['BulletText']))

    story.append(PageBreak())

    # =========================================================================
    # SECTION 11: AUTHENTICATION AND SECURITY
    # =========================================================================
    story.append(Paragraph("11. Authentication and Security", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "Security is central to the KEC College Events Website. The architecture implements a dual-authentication model "
        "distinguishing between student access (passwordless, roster-gated) and administrative control (credentialed, role-enforced).",
        styles['ReportBody']
    ))

    auth_diag_path = os.path.join(IMG_DIR, "auth_flow_diagram.png")
    if os.path.exists(auth_diag_path):
        story.append(KeepTogether([
            Image(auth_diag_path, width=490, height=269),
            Paragraph("Figure 11.1: Dual Authentication & Access Control Flow Diagram", styles['ImgCaption'])
        ]))

    story.append(Paragraph("<b>11.1 Student Hall Ticket Authentication Architecture</b>", styles['SubHeading']))
    story.append(Paragraph(
        "The student authentication workflow (Features 22 & 25) was specifically engineered to solve the operational challenge of "
        "verifying thousands of engineering students without requiring password creation, password resets, or personal email OTP confirmations. "
        "The complete execution pipeline proceeds as follows:",
        styles['ReportBody']
    ))
    story.append(Paragraph(
        "1. <b>Input Normalization:</b> The student inputs their Hall Ticket Number at <code>/student/login</code>. The client uppercases and strips whitespace.<br/>"
        "2. <b>Edge Function Invocation:</b> The client invokes the <code>student-login</code> Edge Function over HTTPS. The edge function executes with Deno serverless runtime.<br/>"
        "3. <b>Dual Rate Limiting:</b> To protect against automated enumeration, the edge function checks <code>public.student_login_attempts</code>. It enforces a strict ceiling of "
        "<b>10 attempts per 15 minutes per Hall Ticket</b> and <b>40 attempts per 15 minutes per client IP</b>. Exceeding requests return HTTP 429 Too Many Attempts.<br/>"
        "4. <b>Roster Verification:</b> Using the Supabase service role key, the edge function performs an ILIKE query on <code>public.students</code> where <code>is_active = true</code>. "
        "Unregistered or deactivated hall tickets immediately receive a 401 Unauthorized response.<br/>"
        "5. <b>Auth Identity Derivation:</b> If no custom email is stored in the roster row, the function generates a deterministic internal Auth email: <code>&lt;hall_ticket&gt;@students.kec.local</code>.<br/>"
        "6. <b>Token Minting:</b> The function invokes <code>admin.auth.admin.generateLink({ type: 'magiclink', email })</code>, extracting the generated <code>hashed_token</code>.<br/>"
        "7. <b>Client Token Exchange:</b> The edge function returns <code>{ ok: true, tokenHash }</code> to the client. The client immediately calls "
        "<code>studentSupabase.auth.verifyOtp({ type: 'magiclink', token_hash })</code>, establishing a real Supabase Auth session on the client without sending any external emails.<br/>"
        "8. <b>Profile Validation & Gating:</b> The client calls <code>current_student_profile()</code> RPC. Once verified, <code>StudentProtectedRoute</code> unlocks the website.",
        styles['ReportBodyIndent']
    ))

    story.append(Paragraph("<b>11.2 Administrator Authentication & Role Authorization</b>", styles['SubHeading']))
    story.append(Paragraph(
        "Administrators access the CMS via <code>/admin/login</code> using email and password. Upon sign-in, the primary client executes a profile query "
        "against <code>public.profiles</code>. The application verifies <code>profile.role === 'admin'</code>. If an authenticated user lacks the admin role, "
        "the session is instantly terminated via <code>supabase.auth.signOut()</code>. Furthermore, all subsequent database write operations carry the admin JWT, "
        "which is independently validated by PostgreSQL Row Level Security using the <code>is_admin()</code> SECURITY DEFINER function.",
        styles['ReportBody']
    ))

    story.append(Paragraph("<b>11.3 Security Audit & Key Findings</b>", styles['SubHeading']))
    sec_audit = [
        ("Client Storage Key Isolation:", "The student client uses a dedicated storage key (<code>sb-*-student-auth-token</code>) completely isolated from the admin storage key. Both user types can operate on the same computer without session overwrite."),
        ("Zero Exposure of Service Role Keys:", "The browser bundle contains only the publishable anon key (<code>VITE_SUPABASE_ANON_KEY</code>). The privileged <code>SUPABASE_SERVICE_ROLE_KEY</code> is strictly confined to serverless Edge Functions and is never exposed in client code."),
        ("PostgreSQL RLS Defense-in-Depth:", "Even if a malicious actor bypassed client-side React route guards, all direct PostgREST database mutations are blocked at the database kernel level by RLS policies."),
        ("Input Sanitization & Protocol Validation:", "The <code>SiteConfigContext</code> and admin forms enforce strict protocol validation (<code>isSafeHttpUrl</code>, <code>toAbsoluteUrl</code>), rejecting any <code>javascript:</code> pseudoprotocols or malformed URIs.")
    ]
    for title, desc in sec_audit:
        story.append(Paragraph(f"• <b>{title}</b> {desc}", styles['BulletText']))

    story.append(PageBreak())

    # =========================================================================
    # SECTION 12: USER GUIDE
    # =========================================================================
    story.append(Paragraph("12. User Guide", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "This section provides operational, step-by-step instructions for students and administrators based directly on the verified user interface.",
        styles['ReportBody']
    ))

    story.append(Paragraph("<b>12.1 Student User Guide</b>", styles['SubHeading']))
    student_steps = [
        ("Step 1: Accessing the Portal", "Open a web browser and navigate to the college events URL. Unauthenticated visitors are automatically directed to the Student Login screen (<code>/student/login</code>)."),
        ("Step 2: Signing In", "Enter your official College Hall Ticket Number (e.g. <code>24F41A3342</code>). Click 'Sign In'. The system verifies your number against the college roster and unlocks the portal within seconds."),
        ("Step 3: Exploring Campus Hub", "Click 'Campus Hub' in the navigation bar to browse both Events and Clubs. Use the search bar to find events by title or venue, or click category pills (Technical, Cultural, Sports, Workshops) to filter."),
        ("Step 4: Viewing Event Details & Registration", "Click any event card to view the Event Details page. Review the event schedule, rules, eligibility criteria, and organizer contact details. Click 'Official Event Website' to access external registration forms."),
        ("Step 5: Checking Announcements & Circulars", "Click the emphasized 'Announcements' tab in the navigation bar. Filter circulars by your Academic Year (e.g. 2nd Year) or Semester. Look for red 'Urgent' or amber 'Important' badges. Click 'Download Document' to view attached official circular PDFs."),
        ("Step 6: Reviewing Competition Results", "Navigate to 'Results' to celebrate competition winners. View podium standings, prize money, department honours, and winner photos."),
        ("Step 7: Contacting the College & Signing Out", "Navigate to 'Contact' to view the college address, phone numbers, or submit an enquiry. When finished, click the Sign-Out icon in the top navigation bar to terminate your session.")
    ]
    for step, desc in student_steps:
        story.append(Paragraph(f"<b>{step}:</b> {desc}", styles['ReportBodyIndent']))

    story.append(Spacer(1, 8))
    story.append(Paragraph("<b>12.2 Administrator User Guide</b>", styles['SubHeading']))
    admin_steps = [
        ("Step 1: Admin Authentication", "Navigate to <code>/admin/login</code>. Enter your authorized administrative email (<code>admin@kec.ac.in</code>) and password. Click 'Sign In' to enter the Admin Dashboard."),
        ("Step 2: Dashboard Metrics Review", "Review the overview cards showing live counts of Total Events, Upcoming Events, Total Clubs, Announcements, Results, Photos, and Unread Enquiries."),
        ("Step 3: Managing Events", "Click 'Events' in the sidebar. Click 'Add New Event' to create an event. Fill in Title, Category, Date, Venue, Description, Organizer, Coordinator Phone/Email, Rules, and Schedule. Use the Image Uploader to attach an event poster. Click 'Create Event'."),
        ("Step 4: Publishing Announcements", "Click 'Announcements' in the sidebar. Click 'Add Announcement'. Set the Priority (Normal, Important, Urgent), target Academic Year/Semester, attach an official PDF document URL, and configure category-specific dates (exams, holidays). Click 'Save Announcement'."),
        ("Step 5: Managing Student Roster", "Click 'Manage Students' in the sidebar. To add an individual student, enter their Hall Ticket Number and click 'Add'. To bulk upload, click 'Download Template' to get the standard format, populate the Excel/CSV file with hall ticket numbers, and click 'Upload Excel'. The system automatically ingests the rows, reporting added counts and duplicates."),
        ("Step 6: Updating Website Settings", "Click 'Settings' in the sidebar. Update the College Address, Email, Contact Number, WhatsApp Number, Instagram Link, or College Website. Click 'Save Changes' to immediately publish updates across the entire site.")
    ]
    for step, desc in admin_steps:
        story.append(Paragraph(f"<b>{step}:</b> {desc}", styles['ReportBodyIndent']))

    story.append(PageBreak())

    # =========================================================================
    # SECTION 13: SCREENSHOTS & VISUAL VERIFICATION
    # =========================================================================
    story.append(Paragraph("13. Screenshots & Visual Verification", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "The following screenshots are genuine, unedited captures of the live application running in the verified local development environment. "
        "Each figure illustrates a core functional component and user workflow.",
        styles['ReportBody']
    ))

    screenshot_items = [
        ("student_login.png", "Figure 13.1: Student Login & Gate Interface (/student/login)",
         "Displays the passwordless entry gate. Students input their Hall Ticket Number (e.g. 24F41A3342). "
         "Features responsive layout, clear instructional copy, and rate-limited backend validation."),
        
        ("home_page.png", "Figure 13.2: College Events Portal Home Page Showcase (/)",
         "Renders the primary institutional entrance: high-resolution campus photography of Kuppam Engineering College, "
         "the official tagline ('Discover. Participate. Celebrate.'), quick navigation buttons, and upcoming event tickers."),
        
        ("events_page.png", "Figure 13.3: College Events Directory with Multi-Faceted Filters (/events)",
         "Illustrates the comprehensive events browsing interface featuring real-time search, category filter pills (Technical, Cultural, Sports, etc.), "
         "status filters (Upcoming, Ongoing, Completed), and date horizon controls with 14 active events."),
        
        ("event_details_page.png", "Figure 13.4: Event Details, Agenda Schedule & Participant Rules (/events/:eventId)",
         "Shows the detailed view for an event (e.g. AI & ML Workshop) including the hero poster banner, 'About This Event' description, "
         "chronological timeline, organizer contacts, and the 'Official Event Website' link."),
        
        ("announcements_page.png", "Figure 13.5: Official Announcements & Academic Circulars (/announcements)",
         "Displays the circulars bulletin board with priority visual tags (Urgent, Important, Normal), target Academic Year filters, "
         "semester filters, examination dates, and official document attachment links."),
        
        ("campus_updates_page.png", "Figure 13.6: Campus Updates & Guest Speaker Directory (/campus-updates)",
         "Features chronological documentation of academic milestones, workshops, and distinguished guest lecture profiles."),
        
        ("results_page.png", "Figure 13.7: Competition Results & Winners Podium (/results)",
         "Illustrates the digital hall of fame showcasing 1st, 2nd, and 3rd place winners, department affiliations, cash prizes, and special recognitions."),
        
        ("gallery_page.png", "Figure 13.8: Media Gallery & Event Photo Albums (/gallery)",
         "Displays the event photo gallery with category filters and interactive modal lightbox viewer for high-resolution photo exploration."),
        
        ("contact_page.png", "Figure 13.9: Institutional Contact Information & Enquiry Form (/contact)",
         "Shows verified college address, interactive campus map, official contact numbers, and the public enquiry submission form."),
        
        ("about_page.png", "Figure 13.10: Institutional Background & Campus Overview (/about)",
         "Presents Kuppam Engineering College's academic profile, institutional vision, campus infrastructure, and student life overview."),
        
        ("admin_login.png", "Figure 13.11: Administrative Access Control Portal (/admin/login)",
         "Displays the credentialed sign-in interface for authorized college administrators with email, password, and profile role verification."),
        
        ("admin_dashboard.png", "Figure 13.12: Administrator CMS Executive Dashboard (/admin/dashboard)",
         "Illustrates the real-time metrics command center showing live counts of Events (14), Upcoming (7), Clubs (10), Announcements (16), "
         "Results (17), Photos (5), and quick-action recent lists for Administrator SATHEESH."),
        
        ("admin_events.png", "Figure 13.13: Event Management & Lifecycle Administration (/admin/events)",
         "Displays the administrative event management table with search, category filtering, status indicators, and edit/delete controls."),
        
        ("admin_announcements.png", "Figure 13.14: Announcement Publishing & Priority CMS (/admin/announcements)",
         "Illustrates the announcement management console allowing administrators to publish notices with urgency levels, academic targets, and attachments."),
        
        ("admin_students.png", "Figure 13.15: Student Roster Management & Bulk Excel Import (/admin/students)",
         "Shows the administrative student roster interface displaying Total Students (1), individual Hall Ticket addition, "
         "and the 'Upload Excel' / 'Download Template' tools powered by SheetJS."),
        
        ("admin_settings.png", "Figure 13.16: Live Website Settings & Social Links Configuration (/admin/settings)",
         "Displays the administrative settings manager allowing instant updates to college address, official email, phone, WhatsApp, "
         "official Instagram link, and official website (https://kec.ac.in/).")
    ]

    for fname, caption, desc in screenshot_items:
        fpath = os.path.join(IMG_DIR, fname)
        if os.path.exists(fpath):
            story.append(KeepTogether([
                Image(fpath, width=470, height=293),
                Paragraph(caption, styles['ImgCaption']),
                Paragraph(desc, styles['ReportBody']),
                Spacer(1, 10)
            ]))
        else:
            story.append(Paragraph(f"<b>[Screenshot Missing: {fname}]</b> — {desc}", styles['ReportBody']))

    story.append(PageBreak())

    # =========================================================================
    # SECTION 14: PROJECT FOLDER STRUCTURE
    # =========================================================================
    story.append(Paragraph("14. Project Folder Structure", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "A complete inspection of the project root directory (<code>D:\\College Event\\</code>) was conducted. "
        "The project follows a clean, modular, and maintainable architecture separating administrative modules, public components, "
        "contexts, services, and database migration scripts.",
        styles['ReportBody']
    ))

    tree_str = """
D:\\College Event\\
├── .env                         # Environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)
├── .env.example                 # Template for required environment variables
├── .gitignore                   # Git exclusion rules (node_modules, .env, dist)
├── ADMIN_SETUP.md               # Administrative setup guide & credentials documentation
├── index.html                   # HTML5 application root entrypoint
├── package.json                 # Project dependencies & npm scripts
├── vite.config.js               # Vite bundler configuration with Tailwind & React plugins
├── public/                      # Static assets served at root
│   ├── favicon.png / svg        # Institutional browser icons
│   └── images/                  # Static photos & category SVGs
│       ├── college-campus.jpg   # Campus photograph
│       ├── clubs/               # Club category vector illustrations
│       ├── events/              # Event category vector illustrations
│       ├── gallery/             # Photo gallery placeholders
│       └── winners/             # Podium winner vector avatars
├── src/                         # Application source code
│   ├── App.jsx                  # Main router & code-split route definitions
│   ├── main.jsx                 # Application entrypoint & DOM mounting
│   ├── index.css                # Global CSS & Tailwind v4 directives
│   ├── admin/                   # Administrative CMS Subsystem
│   │   ├── components/          # AdminHeader, AdminSidebar, AdminLayout, AdminProtectedRoute
│   │   ├── context/             # Admin AuthContext (Supabase email/password + role check)
│   │   ├── pages/               # AdminDashboardPage, AdminEventsPage, AdminEventFormPage,
│   │   │                        # AdminAnnouncementsPage, AdminStudentsPage, AdminSettingsPage, etc.
│   │   └── ui/                  # Admin UI controls (ImageUploader, ListEditor, ScheduleEditor, Toast)
│   ├── components/              # Public & Student Portal Components
│   │   ├── Navbar.jsx           # Responsive header with student sign-out button
│   │   ├── Footer.jsx           # Institutional footer with live site settings
│   │   ├── StudentProtectedRoute.jsx # Route guard gating portal behind active student session
│   │   ├── announcements/       # AnnouncementGrid, AnnouncementSearch, FeaturedAnnouncements
│   │   ├── campusHub/           # CampusHubHeader
│   │   ├── campusUpdates/       # CampusUpdateGrid, CampusUpdateSearch
│   │   ├── clubs/               # ClubCard, ClubGrid, ClubSearch, ClubEvents
│   │   ├── contact/             # ContactForm, ContactDetails, LocationMap, ContactInfoCards
│   │   ├── events/              # EventCard, EventGrid, EventFilters, EventDetailsHero, EventSchedule
│   │   ├── gallery/             # GalleryGrid, GalleryLightbox, FeaturedGallery
│   │   ├── results/             # ResultsGrid, ResultsPodium, WinnerCard
│   │   └── ui/                  # Reusable Icon, Logo, StatusStates, SectionTitle
│   ├── context/                 # Application Context Providers
│   │   ├── StudentAuthContext.jsx # Student session management & Hall Ticket login
│   │   └── SiteConfigContext.jsx  # Global live site settings (phone, email, WhatsApp, address)
│   ├── data/                    # Fallback pre-load data & category constants
│   │   ├── announcements.js, campusUpdates.js, clubs.js, events.js, gallery.js, results.js, site.js
│   │   └── contact.js
│   ├── hooks/                   # Custom React Hooks (useAsyncData.js)
│   ├── lib/                     # Supabase Client Initialization
│   │   └── supabase.js          # Dual client export: supabase (admin) & studentSupabase (student)
│   ├── pages/                   # Public / Student-Gated Page Components
│   │   ├── Home.jsx, CampusHubPage.jsx, EventsPage.jsx, EventDetailsPage.jsx,
│   │   ├── AnnouncementsPage.jsx, AnnouncementDetailsPage.jsx, CampusUpdatesPage.jsx,
│   │   ├── ResultsPage.jsx, GalleryPage.jsx, AboutPage.jsx, ContactPage.jsx,
│   │   └── StudentLoginPage.jsx # Passwordless student login page
│   ├── services/                # PostgREST Data Access Services
│   │   ├── announcementsService.js, campusUpdatesService.js, clubsService.js, contactService.js,
│   │   ├── eventsService.js, galleryService.js, resultsService.js, siteSettingsService.js,
│   │   └── studentAuthService.js, studentsService.js, upcomingActivitiesService.js
│   └── utils/                   # Client Utilities
│       ├── announcementUtils.js, eventFilters.js, studentImport.js (SheetJS), url.js
└── supabase/                    # Supabase Database Migrations & Edge Functions
    ├── schema.sql               # Complete master database schema with RLS & triggers
    ├── seed.sql                 # Baseline seed data for clubs, events, and results
    ├── functions/               # Serverless Deno Edge Functions
    │   ├── student-login/       # Rate-limited student token minting service
    │   └── site-config/         # Cached public website configuration service
    └── migrations/              # Incremental SQL migration history (f12 to f25)
"""
    story.append(Paragraph(f"<pre>{tree_str}</pre>", styles['CodeSnippet']))
    story.append(PageBreak())

    # =========================================================================
    # SECTION 15: INSTALLATION AND LOCAL EXECUTION
    # =========================================================================
    story.append(Paragraph("15. Installation and Local Execution", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "This section documents the exact steps required to install dependencies, configure environment variables, and run the project locally.",
        styles['ReportBody']
    ))

    story.append(Paragraph("<b>15.1 System Prerequisites</b>", styles['SubHeading']))
    story.append(Paragraph("• <b>Node.js:</b> Version 18.0.0 or higher (v24.13.0 verified in testing).", styles['BulletText']))
    story.append(Paragraph("• <b>npm:</b> Version 9.0.0 or higher (v11.11.1 verified in testing).", styles['BulletText']))
    story.append(Paragraph("• <b>Supabase Cloud Project:</b> Active Supabase project instance with PostgreSQL database.", styles['BulletText']))

    story.append(Paragraph("<b>15.2 Environment Configuration (.env)</b>", styles['SubHeading']))
    story.append(Paragraph(
        "Create a file named <code>.env</code> in the project root directory. Populate it with your Supabase project credentials using variable names only:",
        styles['ReportBody']
    ))
    env_code = """# Supabase Cloud Project Configuration (Browser Publishable)
VITE_SUPABASE_URL=https://<your-project-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_<your-publishable-anon-key>

# NOTE: Never include SUPABASE_SERVICE_ROLE_KEY or database passwords in this file.
"""
    story.append(Paragraph(f"<pre>{env_code}</pre>", styles['CodeSnippet']))

    story.append(Paragraph("<b>15.3 Installation & Execution Commands</b>", styles['SubHeading']))
    cmd_code = """# 1. Navigate to the project directory
cd "D:\\College Event"

# 2. Install project dependencies (React 19, Tailwind v4, Vite, Supabase SDK, SheetJS)
npm install

# 3. Start the local Vite development server
npm run dev

# The application initializes on http://localhost:5173

# 4. To build the optimized production bundle
npm run build

# 5. To preview the production build locally
npm run preview
"""
    story.append(Paragraph(f"<pre>{cmd_code}</pre>", styles['CodeSnippet']))

    story.append(Paragraph("<b>15.4 Database Setup & Edge Function Deployment</b>", styles['SubHeading']))
    db_setup_code = """# 1. Apply Schema and Policies:
# Copy the contents of `supabase/schema.sql` and run it in the Supabase SQL Editor.

# 2. Deploy the student-login Edge Function (no JWT verification required):
supabase functions deploy student-login --no-verify-jwt

# 3. Verify that the `gallery-images` storage bucket is set to public read.
"""
    story.append(Paragraph(f"<pre>{db_setup_code}</pre>", styles['CodeSnippet']))
    story.append(PageBreak())

    # =========================================================================
    # SECTION 16: TESTING AND VERIFICATION
    # =========================================================================
    story.append(Paragraph("16. Testing and Verification", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "A comprehensive functional verification suite was executed against the running local development server (<code>http://localhost:5173</code>) "
        "using automated browser execution via Playwright and manual verification. Below is the full test execution log:",
        styles['ReportBody']
    ))

    test_headers = [
        Paragraph("Test ID", styles['TblHeader']),
        Paragraph("Module / Feature", styles['TblHeader']),
        Paragraph("Test Description", styles['TblHeader']),
        Paragraph("Expected Outcome", styles['TblHeader']),
        Paragraph("Actual Verified Result", styles['TblHeader']),
        Paragraph("Status", styles['TblHeader'])
    ]

    tests_data = [
        test_headers,
        [Paragraph("TC-01", styles['TblCellBold']), Paragraph("Student Gate", styles['TblCell']), Paragraph("Access unauthenticated root URL (/)", styles['TblCell']), Paragraph("Redirect to /student/login", styles['TblCell']), Paragraph("Redirected immediately to /student/login", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-02", styles['TblCellBold']), Paragraph("Student Login", styles['TblCell']), Paragraph("Submit unregistered Hall Ticket", styles['TblCell']), Paragraph("Show error: 'not registered'", styles['TblCell']), Paragraph("Error banner displayed; access denied", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-03", styles['TblCellBold']), Paragraph("Student Login", styles['TblCell']), Paragraph("Submit valid Hall Ticket (24F41A3342)", styles['TblCell']), Paragraph("Mint token, sign in, redirect to /", styles['TblCell']), Paragraph("Authenticated; redirected to home page", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-04", styles['TblCellBold']), Paragraph("Student Logout", styles['TblCell']), Paragraph("Click Sign-Out icon in Navbar", styles['TblCell']), Paragraph("Clear token, redirect to login", styles['TblCell']), Paragraph("Token cleared, redirected to /student/login", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-05", styles['TblCellBold']), Paragraph("Admin Login", styles['TblCell']), Paragraph("Submit invalid admin credentials", styles['TblCell']), Paragraph("Display 'Invalid email or password'", styles['TblCell']), Paragraph("Error message displayed; session blocked", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-06", styles['TblCellBold']), Paragraph("Admin Login", styles['TblCell']), Paragraph("Submit valid admin credentials", styles['TblCell']), Paragraph("Verify role='admin', open dashboard", styles['TblCell']), Paragraph("Redirected to /admin/dashboard", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-07", styles['TblCellBold']), Paragraph("Admin Dashboard", styles['TblCell']), Paragraph("Load dashboard metrics cards", styles['TblCell']), Paragraph("Display live counts of events, clubs, etc.", styles['TblCell']), Paragraph("Rendered: 14 Events, 10 Clubs, 16 Notices", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-08", styles['TblCellBold']), Paragraph("Events Module", styles['TblCell']), Paragraph("Filter events by category 'Technical'", styles['TblCell']), Paragraph("Display only Technical events", styles['TblCell']), Paragraph("Filtered list displayed matching events", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-09", styles['TblCellBold']), Paragraph("Events Module", styles['TblCell']), Paragraph("Search events by keyword 'Hackathon'", styles['TblCell']), Paragraph("Display KEC Hackathon card", styles['TblCell']), Paragraph("Hackathon card displayed reactively", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-10", styles['TblCellBold']), Paragraph("Event Details", styles['TblCell']), Paragraph("Click event card link", styles['TblCell']), Paragraph("Load full details, schedule, organizer", styles['TblCell']), Paragraph("Event details, schedule & rules rendered", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-11", styles['TblCellBold']), Paragraph("Announcements", styles['TblCell']), Paragraph("Filter circulars by Year '2nd Year'", styles['TblCell']), Paragraph("Display 2nd Year specific circulars", styles['TblCell']), Paragraph("List filtered by year criteria", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-12", styles['TblCellBold']), Paragraph("Campus Updates", styles['TblCell']), Paragraph("Load /campus-updates page", styles['TblCell']), Paragraph("Display guest lectures and dignitary bios", styles['TblCell']), Paragraph("Updates rendered with guest speaker cards", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-13", styles['TblCellBold']), Paragraph("Results Podium", styles['TblCell']), Paragraph("Load /results page", styles['TblCell']), Paragraph("Display 1st, 2nd, 3rd place winners", styles['TblCell']), Paragraph("Podium rendered with student awards", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-14", styles['TblCellBold']), Paragraph("Media Gallery", styles['TblCell']), Paragraph("Click photo thumbnail in gallery", styles['TblCell']), Paragraph("Open full-screen interactive lightbox", styles['TblCell']), Paragraph("Lightbox modal opened with navigation", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-15", styles['TblCellBold']), Paragraph("Contact Form", styles['TblCell']), Paragraph("Submit enquiry with valid data", styles['TblCell']), Paragraph("Insert into public.contacts, show success", styles['TblCell']), Paragraph("Success alert shown; row inserted in DB", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-16", styles['TblCellBold']), Paragraph("Admin Roster", styles['TblCell']), Paragraph("Add individual student HT No", styles['TblCell']), Paragraph("Insert row into public.students", styles['TblCell']), Paragraph("Roster updated; student registered", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-17", styles['TblCellBold']), Paragraph("Admin Roster", styles['TblCell']), Paragraph("Delete student from roster", styles['TblCell']), Paragraph("Prompt confirmation dialog; remove row", styles['TblCell']), Paragraph("Row deleted; access immediately revoked", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-18", styles['TblCellBold']), Paragraph("Site Settings", styles['TblCell']), Paragraph("Update contact number in Admin CMS", styles['TblCell']), Paragraph("Update public.site_settings row", styles['TblCell']), Paragraph("Saved; changes reflected across footer", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-19", styles['TblCellBold']), Paragraph("Security RLS", styles['TblCell']), Paragraph("Attempt unauthenticated REST write to events", styles['TblCell']), Paragraph("PostgreSQL RLS rejects with 401/403", styles['TblCell']), Paragraph("Database rejected write operation", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
        [Paragraph("TC-20", styles['TblCellBold']), Paragraph("Mobile UI", styles['TblCell']), Paragraph("Test responsive layout on 375px viewport", styles['TblCell']), Paragraph("Mobile hamburger menu toggles drawer", styles['TblCell']), Paragraph("Drawer toggles cleanly without layout breaks", styles['TblCell']), Paragraph("<font color='#059669'><b>Passed</b></font>", styles['TblCell'])],
    ]

    t_tests = Table(tests_data, colWidths=[40, 75, 110, 125, 125, 40])
    t_tests.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#1E3A8A")),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#CBD5E1")),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor("#F8FAFC")]),
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
        ('LEFTPADDING', (0,0), (-1,-1), 4),
        ('RIGHTPADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(t_tests)
    story.append(PageBreak())

    return story
