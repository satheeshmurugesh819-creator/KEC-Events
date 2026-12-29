import os
import matplotlib.pyplot as plt
import matplotlib.patches as patches

OUTPUT_DIR = r"D:\College Event\KEC_College_Events_Submission\screenshots"
os.makedirs(OUTPUT_DIR, exist_ok=True)

def generate_architecture_diagram():
    fig, ax = plt.subplots(figsize=(10, 6.2), dpi=300)
    ax.set_xlim(0, 100)
    ax.set_ylim(0, 100)
    ax.axis('off')

    # Background color
    fig.patch.set_facecolor('#F8FAFC')
    ax.set_facecolor('#F8FAFC')

    # Title
    ax.text(50, 95, "KEC College Events Portal — System Architecture", 
            ha='center', va='center', fontsize=15, fontweight='bold', color='#0F172A')
    ax.text(50, 91, "Multi-Tier Client-Cloud Serverless Architecture", 
            ha='center', va='center', fontsize=10, color='#475569')

    # Tier 1: Client Layer
    box_client = patches.FancyBboxPatch((4, 52), 42, 33, boxstyle="round,pad=1.5", 
                                        ec="#93C5FD", fc="#EFF6FF", lw=1.5)
    ax.add_patch(box_client)
    ax.text(25, 82, "PRESENTATION LAYER (Frontend)", ha='center', va='center', 
            fontsize=11, fontweight='bold', color='#1E40AF')
    
    # Subcomponents in Client
    components_client = [
        "React 19 SPA (React DOM + React Router v7)",
        "Tailwind CSS v4 Responsive UI & Animations",
        "Dual-Client Supabase Isolation Layer",
        "  • supabase (Admin Staff Session)",
        "  • studentSupabase (Student Session)",
        "SheetJS (xlsx) Client-Side Roster Parser"
    ]
    y_pos = 76
    for c in components_client:
        ax.text(8, y_pos, c, ha='left', va='center', fontsize=8.5, color='#1E293B')
        y_pos -= 4.2

    # Tier 2: Edge & Gateway Layer
    box_edge = patches.FancyBboxPatch((54, 52), 42, 33, boxstyle="round,pad=1.5", 
                                      ec="#FCD34D", fc="#FEFCE8", lw=1.5)
    ax.add_patch(box_edge)
    ax.text(75, 82, "GATEWAY & SERVERLESS LOGIC", ha='center', va='center', 
            fontsize=11, fontweight='bold', color='#92400E')
    
    components_edge = [
        "Supabase Edge Functions (Deno Runtime):",
        "  • student-login (HT Rate Limiter & Token Mint)",
        "  • site-config (Public Config Endpoint)",
        "Supabase GoTrue Auth Service:",
        "  • Admin Password Verification",
        "  • Student MagicLink OTP Token Exchange"
    ]
    y_pos = 76
    for c in components_edge:
        ax.text(58, y_pos, c, ha='left', va='center', fontsize=8.5, color='#1E293B')
        y_pos -= 4.5

    # Tier 3: Database & Security Layer
    box_db = patches.FancyBboxPatch((4, 8), 92, 36, boxstyle="round,pad=1.5", 
                                    ec="#86EFAC", fc="#F0FDF4", lw=1.5)
    ax.add_patch(box_db)
    ax.text(50, 41, "DATA & SECURITY ENGINE (Supabase PostgreSQL Cloud)", ha='center', va='center', 
            fontsize=11, fontweight='bold', color='#166534')

    # Columns inside DB
    col1 = [
        "Core Relational Tables:",
        "• events (Schedules, Rules, Eligibility)",
        "• clubs (Activities, Coordinators)",
        "• announcements (Academic Dates/Priority)",
        "• campus_updates (Guest Speakers)",
        "• results (Podium Winners & Awards)",
        "• gallery_albums & gallery_photos"
    ]
    col2 = [
        "Security & Roster Tables:",
        "• students (Admin Roster, HT No)",
        "• student_login_attempts (Audit/Rate Limit)",
        "• profiles (Admin Role Authorization)",
        "• site_settings (Singleton Website Config)",
        "• contacts (Public Enquiries Inbox)"
    ]
    col3 = [
        "Database Engines & RLS:",
        "• Row Level Security (RLS) on all tables",
        "• Stored Procedures & Functions:",
        "    - is_admin() (SECURITY DEFINER)",
        "    - is_active_student()",
        "    - current_student_profile()",
        "• Triggers: set_updated_at(), handle_new_user()",
        "• Storage: gallery-images S3 Bucket"
    ]

    y_pos = 35
    for c in col1:
        ax.text(7, y_pos, c, ha='left', va='center', fontsize=7.5, color='#0F172A')
        y_pos -= 3.7

    y_pos = 35
    for c in col2:
        ax.text(38, y_pos, c, ha='left', va='center', fontsize=7.5, color='#0F172A')
        y_pos -= 3.7

    y_pos = 35
    for c in col3:
        ax.text(68, y_pos, c, ha='left', va='center', fontsize=7.5, color='#0F172A')
        y_pos -= 3.7

    # Connectors / Arrows
    # Client to Edge
    ax.annotate("", xy=(54, 70), xytext=(46, 70),
                arrowprops=dict(arrowstyle="<->", color="#2563EB", lw=2))
    ax.text(50, 72, "HTTPS / REST", ha='center', va='center', fontsize=7.5, fontweight='bold', color="#2563EB")

    # Client to DB (Direct Supabase SDK over PostgREST)
    ax.annotate("", xy=(25, 46), xytext=(25, 52),
                arrowprops=dict(arrowstyle="<->", color="#059669", lw=2))
    ax.text(25, 49, "PostgREST (JWT / RLS)", ha='right', va='center', fontsize=7.5, fontweight='bold', color="#059669")

    # Edge to DB (Service Role Privileged Connection)
    ax.annotate("", xy=(75, 46), xytext=(75, 52),
                arrowprops=dict(arrowstyle="<->", color="#D97706", lw=2))
    ax.text(75, 49, "Service Role (Bypass RLS)", ha='left', va='center', fontsize=7.5, fontweight='bold', color="#D97706")

    plt.tight_layout()
    plt.savefig(os.path.join(OUTPUT_DIR, "system_architecture_diagram.png"), dpi=300, facecolor=fig.get_facecolor(), edgecolor='none')
    plt.close()
    print("Generated system_architecture_diagram.png")

def generate_auth_flow_diagram():
    fig, ax = plt.subplots(figsize=(10, 5.5), dpi=300)
    ax.set_xlim(0, 100)
    ax.set_ylim(0, 100)
    ax.axis('off')

    fig.patch.set_facecolor('#F8FAFC')
    ax.set_facecolor('#F8FAFC')

    ax.text(50, 94, "KEC Portal — Dual Authentication & Access Control Flow", 
            ha='center', va='center', fontsize=14, fontweight='bold', color='#0F172A')

    # Student Flow (Left)
    box_s = patches.FancyBboxPatch((4, 8), 44, 78, boxstyle="round,pad=1.5", 
                                  ec="#93C5FD", fc="#EFF6FF", lw=1.5)
    ax.add_patch(box_s)
    ax.text(26, 82, "STUDENT AUTHENTICATION (Passwordless)", ha='center', va='center', 
            fontsize=10.5, fontweight='bold', color='#1E40AF')

    steps_s = [
        "1. Student enters Hall Ticket Number on /student/login",
        "2. Client invokes 'student-login' Edge Function",
        "3. Edge Function verifies Rate Limits (HT & IP)",
        "4. Edge Function queries 'students' active roster",
        "5. If active, mints MagicLink token via Admin API",
        "6. Client receives token hash (no email required)",
        "7. Client calls supabase.auth.verifyOtp()",
        "8. Session saved in isolated student localStorage key",
        "9. Client executes current_student_profile() RPC",
        "10. StudentProtectedRoute verifies active status",
        "11. Portal Unlocked: Access granted to all college pages"
    ]
    y_pos = 75
    for s in steps_s:
        ax.text(7, y_pos, s, ha='left', va='center', fontsize=7.5, color='#1E293B')
        y_pos -= 6.2

    # Admin Flow (Right)
    box_a = patches.FancyBboxPatch((52, 8), 44, 78, boxstyle="round,pad=1.5", 
                                  ec="#DDD6FE", fc="#F5F3FF", lw=1.5)
    ax.add_patch(box_a)
    ax.text(74, 82, "ADMINISTRATOR AUTHENTICATION", ha='center', va='center', 
            fontsize=10.5, fontweight='bold', color='#5B21B6')

    steps_a = [
        "1. Admin enters Email + Password on /admin/login",
        "2. Supabase Auth validates credentials against auth.users",
        "3. Session JWT returned to primary supabase client",
        "4. AuthContext queries public.profiles where id = user.id",
        "5. Checks role === 'admin'",
        "6. If role != 'admin', signs out immediately",
        "7. AdminProtectedRoute validates profile.role === 'admin'",
        "8. Access granted to /admin/dashboard & modules",
        "9. Database operations verified via is_admin() RLS",
        "10. Write operations permitted on events, roster, etc."
    ]
    y_pos = 75
    for s in steps_a:
        ax.text(55, y_pos, s, ha='left', va='center', fontsize=7.5, color='#1E293B')
        y_pos -= 6.8

    plt.tight_layout()
    plt.savefig(os.path.join(OUTPUT_DIR, "auth_flow_diagram.png"), dpi=300, facecolor=fig.get_facecolor(), edgecolor='none')
    plt.close()
    print("Generated auth_flow_diagram.png")

if __name__ == "__main__":
    generate_architecture_diagram()
    generate_auth_flow_diagram()
