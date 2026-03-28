import { ref } from 'vue';
export const iconList =
    [
        { "name": "Account Balance", "icon": "account_balance", "access_value": 1 },
        { "name": "Add Box", "icon": "add_box", "access_value": 2 },
        { "name": "Add Circle Outline", "icon": "add_circle_outline", "access_value": 3 },
        { "name": "Analytics", "icon": "analytics", "access_value": 1 },
        { "name": "App Registration", "icon": "app_registration", "access_value": 2 },
        { "name": "Assessment", "icon": "assessment", "access_value": 3 },
        { "name": "Assignment", "icon": "assignment", "access_value": 1 },
        { "name": "Assignment Late", "icon": "assignment_late", "access_value": 2 },
        { "name": "Assignment Returned", "icon": "assignment_returned", "access_value": 3 },
        { "name": "Auto Graph", "icon": "auto_graph", "access_value": 1 },
        { "name": "Autorenew", "icon": "autorenew", "access_value": 2 },
        { "name": "Calculate", "icon": "calculate", "access_value": 3 },
        { "name": "Calendar View Day", "icon": "calendar_view_day", "access_value": 1 },
        { "name": "Call Received", "icon": "call_received", "access_value": 2 },
        { "name": "Camera Alt", "icon": "camera_alt", "access_value": 3 },
        { "name": "Campaign", "icon": "campaign", "access_value": 1 },
        { "name": "Cancel", "icon": "cancel", "access_value": 2 },
        { "name": "Cloud Upload", "icon": "cloud_upload", "access_value": 3 },
        { "name": "Compare", "icon": "compare", "access_value": 1 },
        { "name": "Dashboard", "icon": "dashboard", "access_value": 2 },
        { "name": "Description", "icon": "description", "access_value": 3 },
        { "name": "Document Scanner", "icon": "document_scanner", "access_value": 1 },
        { "name": "Domain Verification", "icon": "domain_verification", "access_value": 2 },
        { "name": "Done All", "icon": "done_all", "access_value": 3 },
        { "name": "Download", "icon": "download", "access_value": 1 },
        { "name": "Edit", "icon": "edit", "access_value": 2 },
        { "name": "Emoji Events", "icon": "emoji_events", "access_value": 3 },
        { "name": "Event", "icon": "event", "access_value": 1 },
        { "name": "Event Available", "icon": "event_available", "access_value": 2 },
        { "name": "Event Note", "icon": "event_note", "access_value": 3 },
        { "name": "Fact Check", "icon": "fact_check", "access_value": 1 },
        { "name": "File Download", "icon": "file_download", "access_value": 2 },
        { "name": "Fitness Center", "icon": "fitness_center", "access_value": 3 },
        { "name": "Format List Numbered", "icon": "format_list_numbered", "access_value": 1 },
        { "name": "Functions", "icon": "functions", "access_value": 2 },
        { "name": "Get App", "icon": "get_app", "access_value": 3 },
        { "name": "Groups", "icon": "groups", "access_value": 1 },
        { "name": "Help", "icon": "help", "access_value": 2 },
        { "name": "Help Center", "icon": "help_center", "access_value": 3 },
        { "name": "History", "icon": "history", "access_value": 1 },
        { "name": "How To Reg", "icon": "how_to_reg", "access_value": 2 },
        { "name": "Info", "icon": "info", "access_value": 3 },
        { "name": "Input", "icon": "input", "access_value": 1 },
        { "name": "Insights", "icon": "insights", "access_value": 2 },
        { "name": "Inventory", "icon": "inventory", "access_value": 3 },
        { "name": "Inventory 2", "icon": "inventory_2", "access_value": 1 },
        { "name": "Keyboard Return", "icon": "keyboard_return", "access_value": 2 },
        { "name": "Language", "icon": "language", "access_value": 3 },
        { "name": "Leaderboard", "icon": "leaderboard", "access_value": 1 },
        { "name": "List Alt", "icon": "list_alt", "access_value": 2 },
        { "name": "Login", "icon": "login", "access_value": 3 },
        { "name": "Manage Accounts", "icon": "manage_accounts", "access_value": 1 },
        { "name": "Manage Search", "icon": "manage_search", "access_value": 2 },
        { "name": "Merge Type", "icon": "merge_type", "access_value": 3 },
        { "name": "Monitoring", "icon": "monitoring", "access_value": 1 },
        { "name": "Move To Inbox", "icon": "move_to_inbox", "access_value": 2 },
        { "name": "New Releases", "icon": "new_releases", "access_value": 3 },
        { "name": "Notification Important", "icon": "notification_important", "access_value": 1 },
        { "name": "Notifications Active", "icon": "notifications_active", "access_value": 2 },
        { "name": "Outbox", "icon": "outbox", "access_value": 3 },
        { "name": "Payments", "icon": "payments", "access_value": 1 },
        { "name": "Pending Actions", "icon": "pending_actions", "access_value": 2 },
        { "name": "Percent", "icon": "percent", "access_value": 3 },
        { "name": "Person Add", "icon": "person_add", "access_value": 1 },
        { "name": "Person Search", "icon": "person_search", "access_value": 2 },
        { "name": "Pie Chart", "icon": "pie_chart", "access_value": 3 },
        { "name": "Play Circle", "icon": "play_circle", "access_value": 1 },
        { "name": "Public", "icon": "public", "access_value": 2 },
        { "name": "Query Stats", "icon": "query_stats", "access_value": 3 },
        { "name": "Quiz", "icon": "quiz", "access_value": 1 },
        { "name": "Receipt", "icon": "receipt", "access_value": 2 },
        { "name": "Receipt Long", "icon": "receipt_long", "access_value": 3 },
        { "name": "Report Gmailerrorred", "icon": "report_gmailerrorred", "access_value": 1 },
        { "name": "Report Problem", "icon": "report_problem", "access_value": 2 },
        { "name": "Rule", "icon": "rule", "access_value": 3 },
        { "name": "Rule Folder", "icon": "rule_folder", "access_value": 1 },
        { "name": "Speed", "icon": "speed", "access_value": 2 },
        { "name": "Star Rate", "icon": "star_rate", "access_value": 3 },
        { "name": "Summarize", "icon": "summarize", "access_value": 1 },
        { "name": "Support Agent", "icon": "support_agent", "access_value": 2 },
        { "name": "Table View", "icon": "table_view", "access_value": 3 },
        { "name": "Today", "icon": "today", "access_value": 1 },
        { "name": "Update", "icon": "update", "access_value": 2 },
        { "name": "Verified User", "icon": "verified_user", "access_value": 3 },
        { "name": "Warning", "icon": "warning", "access_value": 1 },
        { "name": "Web", "icon": "web", "access_value": 2 }
    ]

export const menuConfig = {
    DP: { icon: 'account_balance_wallet', desc: 'Depository Participant Services' },
    PMI: { icon: 'bar_chart', desc: 'Project & Market Intelligence' },
    MF: { icon: 'trending_up', desc: 'Mutual Fund Services' },
    INSURANCE: { icon: 'security', desc: 'Insurance Inward & Reports' },
    EDTS: { icon: 'receipt_long', desc: 'Electronic Data Transfer' },
    HR: { icon: 'people', desc: 'Human Resources & Payroll' },
    COURIER: { icon: 'local_shipping', desc: 'Logistics & Inward Tracking' },
    NPS: { icon: 'savings', desc: 'National Pension Scheme' },
};

export const FS_MAP = { sm: '12px', md: '13.5px', lg: '15.5px', xl: '17px' };
export const DEFAULT_SETTINGS = { theme: 'light', navStyle: 'dark', navMode: 'side', accent: 'blue', fontSize: 'lg', reduceMotion: false, smViewMode: 'grid' };

export const ACCENTS = [
    { key: 'blue', color: '#1d4ed8', label: 'Ocean' },
    { key: 'violet', color: '#7c3aed', label: 'Violet' },
    { key: 'emerald', color: '#059669', label: 'Forest' },
    { key: 'rose', color: '#e11d48', label: 'Rose' },
    { key: 'amber', color: '#d97706', label: 'Amber' },
];

export const FONT_SCALES = [
    { key: 'sm', label: 'Small', size: '10px', px: '12px' },
    { key: 'md', label: 'Default', size: '13px', px: '13.5px' },
    { key: 'lg', label: 'Large', size: '16px', px: '15.5px' },
    { key: 'xl', label: 'XL', size: '19px', px: '17px' },
];

export const smTabs = [
    { key: 'Entry', label: 'Entries', icon: 'edit_note' },
    { key: 'Report', label: 'Reports', icon: 'assessment' },
    // { key: 'Fav', label: 'Favourites', icon: 'star' },
];
export const notifs = ref([
    { text: 'DP A/C Opening checklist updated.', time: '5m ago', unread: true },
    { text: '3 Insurance renewals due this week.', time: '30m ago', unread: true },
    { text: 'MF Activity Dashboard refreshed.', time: '2h ago', unread: true },
]);

export const dummyjson = [
    {
        "Menu_Id": 1,
        "Menu_Name": "DP",
        "SubMenus": [
            {
                "Menu_Id": 8,
                "Menu_Name": "Entry",
                "Menu_Path": "1\/8",
                "Children": [
                    {
                        "Menu_Id": 22,
                        "Menu_Name": "Business Partner Query",
                        "Component_Key": "\/dp\/entry\/businesspartnerquery",
                        "Menu_Path": "1\/8\/22"
                    },
                    {
                        "Menu_Id": 23,
                        "Menu_Name": "CC Calendar Details",
                        "Component_Key": "\/dp\/entry\/cccalendardetails",
                        "Menu_Path": "1\/8\/23"
                    },
                    {
                        "Menu_Id": 24,
                        "Menu_Name": "ISIN Query",
                        "Component_Key": "\/dp\/entry\/isinquery",
                        "Menu_Path": "1\/8\/24"
                    },
                    {
                        "Menu_Id": 25,
                        "Menu_Name": "List of Negative Balance",
                        "Component_Key": "\/dp\/entry\/listofnegativebalance",
                        "Menu_Path": "1\/8\/25"
                    },
                    {
                        "Menu_Id": 26,
                        "Menu_Name": "Negative Balance Status",
                        "Component_Key": "\/dp\/entry\/negativebalancestatus",
                        "Menu_Path": "1\/8\/26"
                    },
                    {
                        "Menu_Id": 27,
                        "Menu_Name": "Transmission Help Screen",
                        "Component_Key": "\/dp\/entry\/transmissionhelpscreen",
                        "Menu_Path": "1\/8\/27"
                    },
                    {
                        "Menu_Id": 28,
                        "Menu_Name": "Statement Cancellation",
                        "Component_Key": "\/dp\/entry\/statementcancellation",
                        "Menu_Path": "1\/8\/28"
                    },
                    {
                        "Menu_Id": 29,
                        "Menu_Name": "Statement of Holdings",
                        "Component_Key": "\/dp\/entry\/statementofholdings",
                        "Menu_Path": "1\/8\/29"
                    },
                    {
                        "Menu_Id": 30,
                        "Menu_Name": "DP A\/C Opening Requirements",
                        "Component_Key": "\/dp\/entry\/dpacopeningrequirements",
                        "Menu_Path": "1\/8\/30"
                    },
                    {
                        "Menu_Id": 31,
                        "Menu_Name": "Trading and Demat Circulars",
                        "Component_Key": "\/dp\/entry\/tradinganddematcirculars",
                        "Menu_Path": "1\/8\/31"
                    },
                    {
                        "Menu_Id": 32,
                        "Menu_Name": "Rquest Status Report",
                        "Component_Key": "\/dp\/entry\/rqueststatusreport",
                        "Menu_Path": "1\/8\/32"
                    },
                    {
                        "Menu_Id": 33,
                        "Menu_Name": "DP Entry",
                        "Component_Key": "\/dp\/entry\/dpentry",
                        "Menu_Path": "1\/8\/33"
                    },
                    {
                        "Menu_Id": 34,
                        "Menu_Name": "Aadhaar Verification Request",
                        "Component_Key": "\/dp\/entry\/aadhaarverificationrequest",
                        "Menu_Path": "1\/8\/34"
                    },
                    {
                        "Menu_Id": 35,
                        "Menu_Name": "e-Acopening Entry - CustID Wise",
                        "Component_Key": "\/dp\/entry\/eacopeningentrycustidwise",
                        "Menu_Path": "1\/8\/35"
                    },
                    {
                        "Menu_Id": 36,
                        "Menu_Name": "Client Modification e-kyc Entry",
                        "Component_Key": "\/dp\/entry\/clientmodificationekycentry",
                        "Menu_Path": "1\/8\/36"
                    },
                    {
                        "Menu_Id": 37,
                        "Menu_Name": "Annexure LA Inward",
                        "Component_Key": "\/dp\/entry\/annexurelainward",
                        "Menu_Path": "1\/8\/37"
                    },
                    {
                        "Menu_Id": 38,
                        "Menu_Name": "Annexure LA Book Request",
                        "Component_Key": "\/dp\/entry\/annexurelabookrequest",
                        "Menu_Path": "1\/8\/38"
                    },
                    {
                        "Menu_Id": 39,
                        "Menu_Name": "Billing",
                        "Component_Key": "\/dp\/entry\/billing",
                        "Menu_Path": "1\/8\/39"
                    },
                    {
                        "Menu_Id": 40,
                        "Menu_Name": "Demat Entry(new version)",
                        "Component_Key": "\/dp\/entry\/dematentrynewversion",
                        "Menu_Path": "1\/8\/40"
                    },
                    {
                        "Menu_Id": 41,
                        "Menu_Name": "Equity Demat",
                        "Component_Key": "\/dp\/entry\/equitydemat",
                        "Menu_Path": "1\/8\/41"
                    },
                    {
                        "Menu_Id": 42,
                        "Menu_Name": "MF Demat",
                        "Component_Key": "\/dp\/entry\/mfdemat",
                        "Menu_Path": "1\/8\/42"
                    },
                    {
                        "Menu_Id": 43,
                        "Menu_Name": "Remat",
                        "Component_Key": "\/dp\/entry\/remat",
                        "Menu_Path": "1\/8\/43"
                    },
                    {
                        "Menu_Id": 44,
                        "Menu_Name": "Repurchase",
                        "Component_Key": "\/dp\/entry\/repurchase",
                        "Menu_Path": "1\/8\/44"
                    },
                    {
                        "Menu_Id": 45,
                        "Menu_Name": "Redemption",
                        "Component_Key": "\/dp\/entry\/redemption",
                        "Menu_Path": "1\/8\/45"
                    },
                    {
                        "Menu_Id": 46,
                        "Menu_Name": "Reconversion",
                        "Component_Key": "\/dp\/entry\/reconversion",
                        "Menu_Path": "1\/8\/46"
                    },
                    {
                        "Menu_Id": 47,
                        "Menu_Name": "Annexure LateFee Entry",
                        "Component_Key": "\/dp\/entry\/annexurelatefeeentry",
                        "Menu_Path": "1\/8\/47"
                    },
                    {
                        "Menu_Id": 48,
                        "Menu_Name": "Statement Request",
                        "Component_Key": "\/dp\/entry\/statementrequest",
                        "Menu_Path": "1\/8\/48"
                    },
                    {
                        "Menu_Id": 49,
                        "Menu_Name": "A\/C Opening",
                        "Component_Key": "\/dp\/entry\/acopening",
                        "Menu_Path": "1\/8\/49"
                    },
                    {
                        "Menu_Id": 50,
                        "Menu_Name": "Client Modification Entry",
                        "Component_Key": "\/dp\/entry\/clientmodificationentry",
                        "Menu_Path": "1\/8\/50"
                    },
                    {
                        "Menu_Id": 51,
                        "Menu_Name": "KRA Entry",
                        "Component_Key": "\/dp\/entry\/kraentry",
                        "Menu_Path": "1\/8\/51"
                    },
                    {
                        "Menu_Id": 52,
                        "Menu_Name": "Application Stock(A\/C Open)",
                        "Component_Key": "\/dp\/entry\/applicationstockacopen",
                        "Menu_Path": "1\/8\/52"
                    },
                    {
                        "Menu_Id": 53,
                        "Menu_Name": "A\/C Closing",
                        "Component_Key": "\/dp\/entry\/acclosing",
                        "Menu_Path": "1\/8\/53"
                    },
                    {
                        "Menu_Id": 54,
                        "Menu_Name": "Payment Request through SMS",
                        "Component_Key": "\/dp\/entry\/paymentrequestthroughsms",
                        "Menu_Path": "1\/8\/54"
                    },
                    {
                        "Menu_Id": 55,
                        "Menu_Name": "UPI Payment Request",
                        "Component_Key": "\/dp\/entry\/upipaymentrequest",
                        "Menu_Path": "1\/8\/55"
                    },
                    {
                        "Menu_Id": 56,
                        "Menu_Name": "DP Prepaid Service Payment Request",
                        "Component_Key": "\/dp\/entry\/dpprepaidservicepaymentrequest",
                        "Menu_Path": "1\/8\/56"
                    },
                    {
                        "Menu_Id": 57,
                        "Menu_Name": "Margin UnPledge Creation",
                        "Component_Key": "\/dp\/entry\/marginunpledgecreation",
                        "Menu_Path": "1\/8\/57"
                    },
                    {
                        "Menu_Id": 58,
                        "Menu_Name": "Margin Pledge Creation",
                        "Component_Key": "\/dp\/entry\/marginpledgecreation",
                        "Menu_Path": "1\/8\/58"
                    },
                    {
                        "Menu_Id": 59,
                        "Menu_Name": "Billing Extra Amount",
                        "Component_Key": "\/dp\/entry\/billingextraamount",
                        "Menu_Path": "1\/8\/59"
                    },
                    {
                        "Menu_Id": 60,
                        "Menu_Name": "HDFC Billing Instrument Upload",
                        "Component_Key": "\/dp\/entry\/hdfcbillinginstrumentupload",
                        "Menu_Path": "1\/8\/60"
                    },
                    {
                        "Menu_Id": 61,
                        "Menu_Name": "DP Reconciliation Waiting Report",
                        "Component_Key": "\/dp\/entry\/dpreconciliationwaitingreport",
                        "Menu_Path": "1\/8\/61"
                    },
                    {
                        "Menu_Id": 62,
                        "Menu_Name": "CKYC ENTRY",
                        "Component_Key": "\/dp\/entry\/ckycentry",
                        "Menu_Path": "1\/8\/62"
                    },
                    {
                        "Menu_Id": 63,
                        "Menu_Name": "DDPI Activation",
                        "Component_Key": "\/dp\/entry\/ddpiactivation",
                        "Menu_Path": "1\/8\/63"
                    },
                    {
                        "Menu_Id": 64,
                        "Menu_Name": "DDPI DeActivation",
                        "Component_Key": "\/dp\/entry\/ddpideactivation",
                        "Menu_Path": "1\/8\/64"
                    },
                    {
                        "Menu_Id": 65,
                        "Menu_Name": "Bulk Equity Demat Entry",
                        "Component_Key": "\/dp\/entry\/bulkequitydematentry",
                        "Menu_Path": "1\/8\/65"
                    },
                    {
                        "Menu_Id": 66,
                        "Menu_Name": "Annexure LA Entry",
                        "Component_Key": "\/dp\/entry\/annexurelaentry",
                        "Menu_Path": "1\/8\/66"
                    },
                    {
                        "Menu_Id": 67,
                        "Menu_Name": "Trans Charges Reduction",
                        "Component_Key": "\/dp\/entry\/transchargesreduction",
                        "Menu_Path": "1\/8\/67"
                    },
                    {
                        "Menu_Id": 68,
                        "Menu_Name": "NRI A\/C Opening Entry",
                        "Component_Key": "\/dp\/entry\/nriacopeningentry",
                        "Menu_Path": "1\/8\/68"
                    },
                    {
                        "Menu_Id": 69,
                        "Menu_Name": "EIA A\/C OPENING ENTRY",
                        "Component_Key": "\/dp\/entry\/eiaacopeningentry",
                        "Menu_Path": "1\/8\/69"
                    }
                ]
            },
            {
                "Menu_Id": 9,
                "Menu_Name": "Report",
                "Menu_Path": "1\/9",
                "Children": [
                    {
                        "Menu_Id": 70,
                        "Menu_Name": "A\/C Open Scheme Wise Count Report",
                        "Component_Key": "\/dp\/report\/acopenschemewisecountreport",
                        "Menu_Path": "1\/9\/70"
                    },
                    {
                        "Menu_Id": 71,
                        "Menu_Name": "DP Query Report",
                        "Component_Key": "\/dp\/report\/dpqueryreport",
                        "Menu_Path": "1\/9\/71"
                    },
                    {
                        "Menu_Id": 72,
                        "Menu_Name": "AC Opening",
                        "Component_Key": "\/dp\/report\/acopening",
                        "Menu_Path": "1\/9\/72"
                    },
                    {
                        "Menu_Id": 73,
                        "Menu_Name": "eAC Opening",
                        "Component_Key": "\/dp\/report\/eacopening",
                        "Menu_Path": "1\/9\/73"
                    },
                    {
                        "Menu_Id": 74,
                        "Menu_Name": "eAc Opening Self",
                        "Component_Key": "\/dp\/report\/eacopeningself",
                        "Menu_Path": "1\/9\/74"
                    },
                    {
                        "Menu_Id": 75,
                        "Menu_Name": "AC Closing",
                        "Component_Key": "\/dp\/report\/acclosing",
                        "Menu_Path": "1\/9\/75"
                    },
                    {
                        "Menu_Id": 76,
                        "Menu_Name": "Billing",
                        "Component_Key": "\/dp\/report\/billing",
                        "Menu_Path": "1\/9\/76"
                    },
                    {
                        "Menu_Id": 77,
                        "Menu_Name": "Demat",
                        "Component_Key": "\/dp\/report\/demat",
                        "Menu_Path": "1\/9\/77"
                    },
                    {
                        "Menu_Id": 78,
                        "Menu_Name": "MF Demat",
                        "Component_Key": "\/dp\/report\/mfdemat",
                        "Menu_Path": "1\/9\/78"
                    },
                    {
                        "Menu_Id": 79,
                        "Menu_Name": "Remat",
                        "Component_Key": "\/dp\/report\/remat",
                        "Menu_Path": "1\/9\/79"
                    },
                    {
                        "Menu_Id": 80,
                        "Menu_Name": "MF Redemption",
                        "Component_Key": "\/dp\/report\/mfredemption",
                        "Menu_Path": "1\/9\/80"
                    },
                    {
                        "Menu_Id": 81,
                        "Menu_Name": "MF Reconversion",
                        "Component_Key": "\/dp\/report\/mfreconversion",
                        "Menu_Path": "1\/9\/81"
                    },
                    {
                        "Menu_Id": 82,
                        "Menu_Name": "Repurchase",
                        "Component_Key": "\/dp\/report\/repurchase",
                        "Menu_Path": "1\/9\/82"
                    },
                    {
                        "Menu_Id": 83,
                        "Menu_Name": "Client Modification",
                        "Component_Key": "\/dp\/report\/clientmodification",
                        "Menu_Path": "1\/9\/83"
                    },
                    {
                        "Menu_Id": 84,
                        "Menu_Name": "ekyc Client Modification",
                        "Component_Key": "\/dp\/report\/ekycclientmodification",
                        "Menu_Path": "1\/9\/84"
                    },
                    {
                        "Menu_Id": 85,
                        "Menu_Name": "DP Reports",
                        "Component_Key": "\/dp\/report\/dpreports",
                        "Menu_Path": "1\/9\/85"
                    },
                    {
                        "Menu_Id": 86,
                        "Menu_Name": "Day\/Status Report",
                        "Component_Key": "\/dp\/report\/daystatusreport",
                        "Menu_Path": "1\/9\/86"
                    },
                    {
                        "Menu_Id": 87,
                        "Menu_Name": "DP Payment Request",
                        "Component_Key": "\/dp\/report\/dppaymentrequest",
                        "Menu_Path": "1\/9\/87"
                    },
                    {
                        "Menu_Id": 88,
                        "Menu_Name": "Query Report",
                        "Component_Key": "\/dp\/report\/queryreport",
                        "Menu_Path": "1\/9\/88"
                    },
                    {
                        "Menu_Id": 89,
                        "Menu_Name": "Ack.No wise\/Query Screen",
                        "Component_Key": "\/dp\/report\/acknowisequeryscreen",
                        "Menu_Path": "1\/9\/89"
                    },
                    {
                        "Menu_Id": 90,
                        "Menu_Name": "Panno wise",
                        "Component_Key": "\/dp\/report\/pannowise",
                        "Menu_Path": "1\/9\/90"
                    },
                    {
                        "Menu_Id": 91,
                        "Menu_Name": "DPID ClntID wise",
                        "Component_Key": "\/dp\/report\/dpidclntidwise",
                        "Menu_Path": "1\/9\/91"
                    },
                    {
                        "Menu_Id": 92,
                        "Menu_Name": "Trading Code wise",
                        "Component_Key": "\/dp\/report\/tradingcodewise",
                        "Menu_Path": "1\/9\/92"
                    },
                    {
                        "Menu_Id": 93,
                        "Menu_Name": "IEPCustid wise",
                        "Component_Key": "\/dp\/report\/iepcustidwise",
                        "Menu_Path": "1\/9\/93"
                    },
                    {
                        "Menu_Id": 94,
                        "Menu_Name": "Cancel Request Status",
                        "Component_Key": "\/dp\/report\/cancelrequeststatus",
                        "Menu_Path": "1\/9\/94"
                    },
                    {
                        "Menu_Id": 95,
                        "Menu_Name": "Cancelled Report",
                        "Component_Key": "\/dp\/report\/cancelledreport",
                        "Menu_Path": "1\/9\/95"
                    },
                    {
                        "Menu_Id": 96,
                        "Menu_Name": "Margin Pledge Waiting NSDL Process",
                        "Component_Key": "\/dp\/report\/marginpledgewaitingnsdlprocess",
                        "Menu_Path": "1\/9\/96"
                    },
                    {
                        "Menu_Id": 97,
                        "Menu_Name": "Excel Download",
                        "Component_Key": "\/dp\/report\/exceldownload",
                        "Menu_Path": "1\/9\/97"
                    },
                    {
                        "Menu_Id": 98,
                        "Menu_Name": "Action Taken by branch for Rejected Documents",
                        "Component_Key": "\/dp\/report\/actiontakenbybranchforrejecteddocuments",
                        "Menu_Path": "1\/9\/98"
                    },
                    {
                        "Menu_Id": 99,
                        "Menu_Name": "Margin UnPledge Waiting NSDL Process",
                        "Component_Key": "\/dp\/report\/marginunpledgewaitingnsdlprocess",
                        "Menu_Path": "1\/9\/99"
                    },
                    {
                        "Menu_Id": 100,
                        "Menu_Name": "Client id Wise Freeze Details Verification",
                        "Component_Key": "\/dp\/report\/clientidwisefreezedetailsverification",
                        "Menu_Path": "1\/9\/100"
                    },
                    {
                        "Menu_Id": 101,
                        "Menu_Name": "EIA A\/C OPENING DAYWISE REPORT",
                        "Component_Key": "\/dp\/report\/eiaacopeningdaywisereport",
                        "Menu_Path": "1\/9\/101"
                    },
                    {
                        "Menu_Id": 102,
                        "Menu_Name": "EIA A\/C- WAITING FOR APPLICATION SCANNING",
                        "Component_Key": "\/dp\/report\/eiaacwaitingforapplicationscanning",
                        "Menu_Path": "1\/9\/102"
                    },
                    {
                        "Menu_Id": 103,
                        "Menu_Name": "KRA Registration Check",
                        "Component_Key": "\/dp\/report\/kraregistrationcheck",
                        "Menu_Path": "1\/9\/103"
                    }
                ]
            }
        ]
    },
    {
        "Menu_Id": 2,
        "Menu_Name": "PMI",
        "SubMenus": [
            {
                "Menu_Id": 10,
                "Menu_Name": "Entry",
                "Menu_Path": "2\/10",
                "Children": [
                    {
                        "Menu_Id": 104,
                        "Menu_Name": "Ack Request Entry",
                        "Component_Key": "\/pmi\/entry\/ackrequestentry",
                        "Menu_Path": "2\/10\/104"
                    },
                    {
                        "Menu_Id": 105,
                        "Menu_Name": "Event Data Entry",
                        "Component_Key": "\/pmi\/entry\/eventdataentry",
                        "Menu_Path": "2\/10\/105"
                    },
                    {
                        "Menu_Id": 106,
                        "Menu_Name": "Financial Fitness Entry(FFR)",
                        "Component_Key": "\/pmi\/entry\/ffrentry",
                        "Menu_Path": "2\/10\/106"
                    },
                    {
                        "Menu_Id": 107,
                        "Menu_Name": "PMI BO ENTRY",
                        "Component_Key": "\/pmi\/entry\/pmiboentry",
                        "Menu_Path": "2\/10\/107"
                    },
                    {
                        "Menu_Id": 108,
                        "Menu_Name": "Deposit",
                        "Component_Key": "\/pmi\/entry\/deposit",
                        "Menu_Path": "2\/10\/108"
                    },
                    {
                        "Menu_Id": 109,
                        "Menu_Name": "MF Physical",
                        "Component_Key": "\/pmi\/entry\/mfphysical",
                        "Menu_Path": "2\/10\/109"
                    },
                    {
                        "Menu_Id": 110,
                        "Menu_Name": "MF e-Physical (MFD)",
                        "Component_Key": "\/pmi\/entry\/mfdentry",
                        "Menu_Path": "2\/10\/110"
                    },
                    {
                        "Menu_Id": 111,
                        "Menu_Name": "MF Exchange Platform(MFSS)",
                        "Component_Key": "\/pmi\/entry\/mfssentry",
                        "Menu_Path": "2\/10\/111"
                    },
                    {
                        "Menu_Id": 112,
                        "Menu_Name": "SGB",
                        "Component_Key": "\/pmi\/entry\/sgb",
                        "Menu_Path": "2\/10\/112"
                    },
                    {
                        "Menu_Id": 113,
                        "Menu_Name": "iMandate Registration",
                        "Component_Key": "\/pmi\/entry\/imandateregistration",
                        "Menu_Path": "2\/10\/113"
                    },
                    {
                        "Menu_Id": 114,
                        "Menu_Name": "Bonds Physical",
                        "Component_Key": "\/pmi\/entry\/bondsphysical",
                        "Menu_Path": "2\/10\/114"
                    },
                    {
                        "Menu_Id": 115,
                        "Menu_Name": "E-Bonds",
                        "Component_Key": "\/pmi\/entry\/ebonds",
                        "Menu_Path": "2\/10\/115"
                    },
                    {
                        "Menu_Id": 116,
                        "Menu_Name": "IPO",
                        "Component_Key": "\/pmi\/entry\/ipo",
                        "Menu_Path": "2\/10\/116"
                    },
                    {
                        "Menu_Id": 117,
                        "Menu_Name": "Offer For Sale Entry",
                        "Component_Key": "\/pmi\/entry\/ofsentry",
                        "Menu_Path": "2\/10\/117"
                    },
                    {
                        "Menu_Id": 118,
                        "Menu_Name": "PMI DOCUMENT ENTRY",
                        "Component_Key": "\/pmi\/entry\/pmidocumententry",
                        "Menu_Path": "2\/10\/118"
                    },
                    {
                        "Menu_Id": 119,
                        "Menu_Name": "Life Insurance Inward Shriram",
                        "Component_Key": "\/pmi\/entry\/liinwardshriram",
                        "Menu_Path": "2\/10\/119"
                    },
                    {
                        "Menu_Id": 120,
                        "Menu_Name": "Life Insurance Inward",
                        "Component_Key": "\/pmi\/entry\/liinward",
                        "Menu_Path": "2\/10\/120"
                    },
                    {
                        "Menu_Id": 121,
                        "Menu_Name": "Life Insurance Application",
                        "Component_Key": "\/pmi\/entry\/liapplication",
                        "Menu_Path": "2\/10\/121"
                    },
                    {
                        "Menu_Id": 122,
                        "Menu_Name": "Life Insurance Renewal",
                        "Component_Key": "\/pmi\/entry\/lirenewal",
                        "Menu_Path": "2\/10\/122"
                    },
                    {
                        "Menu_Id": 123,
                        "Menu_Name": "Deposit Franchisee",
                        "Component_Key": "\/pmi\/entry\/depositfranchisee",
                        "Menu_Path": "2\/10\/123"
                    },
                    {
                        "Menu_Id": 124,
                        "Menu_Name": "Mutualfund Franchisee",
                        "Component_Key": "\/pmi\/entry\/mffranchisee",
                        "Menu_Path": "2\/10\/124"
                    },
                    {
                        "Menu_Id": 125,
                        "Menu_Name": "Bonds Franchisee",
                        "Component_Key": "\/pmi\/entry\/bondsfranchisee",
                        "Menu_Path": "2\/10\/125"
                    },
                    {
                        "Menu_Id": 126,
                        "Menu_Name": "ITR Receipt",
                        "Component_Key": "\/pmi\/entry\/itrreceipt",
                        "Menu_Path": "2\/10\/126"
                    },
                    {
                        "Menu_Id": 127,
                        "Menu_Name": "Updation of Folio",
                        "Component_Key": "\/pmi\/entry\/folioupdation",
                        "Menu_Path": "2\/10\/127"
                    },
                    {
                        "Menu_Id": 128,
                        "Menu_Name": "MFSS Branch Confirmation",
                        "Component_Key": "\/pmi\/entry\/mfssconfirmation",
                        "Menu_Path": "2\/10\/128"
                    },
                    {
                        "Menu_Id": 129,
                        "Menu_Name": "MFSS Client Query",
                        "Component_Key": "\/pmi\/entry\/mfssquery",
                        "Menu_Path": "2\/10\/129"
                    }
                ]
            },
            {
                "Menu_Id": 11,
                "Menu_Name": "Report",
                "Menu_Path": "2\/11",
                "Children": [
                    {
                        "Menu_Id": 130,
                        "Menu_Name": "MFSS Entry Status Report",
                        "Component_Key": "\/pmi\/report\/mfssstatusreport",
                        "Menu_Path": "2\/11\/130"
                    },
                    {
                        "Menu_Id": 131,
                        "Menu_Name": "Brokerage Reduction 2nd Lvl",
                        "Component_Key": "\/pmi\/report\/brokeragereductionreport",
                        "Menu_Path": "2\/11\/131"
                    },
                    {
                        "Menu_Id": 132,
                        "Menu_Name": "Brokerage Reduction Request",
                        "Component_Key": "\/pmi\/report\/brokeragerequestreport",
                        "Menu_Path": "2\/11\/132"
                    },
                    {
                        "Menu_Id": 133,
                        "Menu_Name": "Creation Report",
                        "Component_Key": "\/pmi\/report\/creationreport",
                        "Menu_Path": "2\/11\/133"
                    },
                    {
                        "Menu_Id": 134,
                        "Menu_Name": "Marketing Data",
                        "Component_Key": "\/pmi\/report\/marketingdata",
                        "Menu_Path": "2\/11\/134"
                    },
                    {
                        "Menu_Id": 135,
                        "Menu_Name": "Updation Report",
                        "Component_Key": "\/pmi\/report\/updationreport",
                        "Menu_Path": "2\/11\/135"
                    },
                    {
                        "Menu_Id": 136,
                        "Menu_Name": "Customer ID Creation",
                        "Component_Key": "\/pmi\/report\/custidcreation",
                        "Menu_Path": "2\/11\/136"
                    },
                    {
                        "Menu_Id": 137,
                        "Menu_Name": "Customer ID Updation",
                        "Component_Key": "\/pmi\/report\/custidupdation",
                        "Menu_Path": "2\/11\/137"
                    },
                    {
                        "Menu_Id": 138,
                        "Menu_Name": "Customer ID Merged",
                        "Component_Key": "\/pmi\/report\/custidmerge",
                        "Menu_Path": "2\/11\/138"
                    },
                    {
                        "Menu_Id": 139,
                        "Menu_Name": "Financial Planner Entry",
                        "Component_Key": "\/pmi\/report\/fpentry",
                        "Menu_Path": "2\/11\/139"
                    },
                    {
                        "Menu_Id": 140,
                        "Menu_Name": "Financial Planner Report",
                        "Component_Key": "\/pmi\/report\/fpreport",
                        "Menu_Path": "2\/11\/140"
                    },
                    {
                        "Menu_Id": 141,
                        "Menu_Name": "Customer Event Extract",
                        "Component_Key": "\/pmi\/report\/eventextract",
                        "Menu_Path": "2\/11\/141"
                    },
                    {
                        "Menu_Id": 142,
                        "Menu_Name": "Customer Event Report",
                        "Component_Key": "\/pmi\/report\/eventreport",
                        "Menu_Path": "2\/11\/142"
                    },
                    {
                        "Menu_Id": 143,
                        "Menu_Name": "Customer ID Search",
                        "Component_Key": "\/pmi\/report\/custidsearch",
                        "Menu_Path": "2\/11\/143"
                    },
                    {
                        "Menu_Id": 144,
                        "Menu_Name": "Dash Board Report",
                        "Component_Key": "\/pmi\/report\/dashboardreport",
                        "Menu_Path": "2\/11\/144"
                    },
                    {
                        "Menu_Id": 145,
                        "Menu_Name": "New Cust. Dash Board",
                        "Component_Key": "\/pmi\/report\/newcustdashboard",
                        "Menu_Path": "2\/11\/145"
                    },
                    {
                        "Menu_Id": 146,
                        "Menu_Name": "Performance Report",
                        "Component_Key": "\/pmi\/report\/perfreport",
                        "Menu_Path": "2\/11\/146"
                    },
                    {
                        "Menu_Id": 147,
                        "Menu_Name": "Productwise Client Report",
                        "Component_Key": "\/pmi\/report\/prodclientreport",
                        "Menu_Path": "2\/11\/147"
                    },
                    {
                        "Menu_Id": 148,
                        "Menu_Name": "Companywise Extract",
                        "Component_Key": "\/pmi\/report\/compextract",
                        "Menu_Path": "2\/11\/148"
                    },
                    {
                        "Menu_Id": 149,
                        "Menu_Name": "CRM",
                        "Component_Key": "\/pmi\/report\/crmdashboard",
                        "Menu_Path": "2\/11\/149"
                    },
                    {
                        "Menu_Id": 150,
                        "Menu_Name": "Day wise Extract Report",
                        "Component_Key": "\/pmi\/report\/dayextract",
                        "Menu_Path": "2\/11\/150"
                    },
                    {
                        "Menu_Id": 151,
                        "Menu_Name": "Duplicate Ack. Print",
                        "Component_Key": "\/pmi\/report\/ackprint",
                        "Menu_Path": "2\/11\/151"
                    },
                    {
                        "Menu_Id": 152,
                        "Menu_Name": "E-Bonds Allotment Status",
                        "Component_Key": "\/pmi\/report\/edebtstatus",
                        "Menu_Path": "2\/11\/152"
                    },
                    {
                        "Menu_Id": 153,
                        "Menu_Name": "Event Data Report",
                        "Component_Key": "\/pmi\/report\/eventdatareport",
                        "Menu_Path": "2\/11\/153"
                    },
                    {
                        "Menu_Id": 154,
                        "Menu_Name": "IIP Report",
                        "Component_Key": "\/pmi\/report\/iipreport",
                        "Menu_Path": "2\/11\/154"
                    },
                    {
                        "Menu_Id": 155,
                        "Menu_Name": "Income Reports",
                        "Component_Key": "\/pmi\/report\/incomereport",
                        "Menu_Path": "2\/11\/155"
                    },
                    {
                        "Menu_Id": 156,
                        "Menu_Name": "PMI Document Reports",
                        "Component_Key": "\/pmi\/report\/docreport",
                        "Menu_Path": "2\/11\/156"
                    },
                    {
                        "Menu_Id": 157,
                        "Menu_Name": "PMI Query Report",
                        "Component_Key": "\/pmi\/report\/queryreport",
                        "Menu_Path": "2\/11\/157"
                    },
                    {
                        "Menu_Id": 158,
                        "Menu_Name": "Day\/Status Report",
                        "Component_Key": "\/pmi\/report\/statusdayreport",
                        "Menu_Path": "2\/11\/158"
                    },
                    {
                        "Menu_Id": 159,
                        "Menu_Name": "Ack.No wise",
                        "Component_Key": "\/pmi\/report\/acknoreport",
                        "Menu_Path": "2\/11\/159"
                    },
                    {
                        "Menu_Id": 160,
                        "Menu_Name": "Panno wise",
                        "Component_Key": "\/pmi\/report\/panreport",
                        "Menu_Path": "2\/11\/160"
                    },
                    {
                        "Menu_Id": 161,
                        "Menu_Name": "IepcustId without Date",
                        "Component_Key": "\/pmi\/report\/iepcustnodate",
                        "Menu_Path": "2\/11\/161"
                    },
                    {
                        "Menu_Id": 162,
                        "Menu_Name": "IepcustId Datewise",
                        "Component_Key": "\/pmi\/report\/iepcustdatewise",
                        "Menu_Path": "2\/11\/162"
                    },
                    {
                        "Menu_Id": 163,
                        "Menu_Name": "Entrydatewise Cancellation",
                        "Component_Key": "\/pmi\/report\/entrycancelreport",
                        "Menu_Path": "2\/11\/163"
                    },
                    {
                        "Menu_Id": 164,
                        "Menu_Name": "Cancellation Datewise",
                        "Component_Key": "\/pmi\/report\/datewisecancel",
                        "Menu_Path": "2\/11\/164"
                    },
                    {
                        "Menu_Id": 165,
                        "Menu_Name": "Physical Courier Print",
                        "Component_Key": "\/pmi\/report\/courierprint",
                        "Menu_Path": "2\/11\/165"
                    },
                    {
                        "Menu_Id": 166,
                        "Menu_Name": "Cart Pending Report",
                        "Component_Key": "\/pmi\/report\/cartpending",
                        "Menu_Path": "2\/11\/166"
                    },
                    {
                        "Menu_Id": 167,
                        "Menu_Name": "iMandate Pending Report",
                        "Component_Key": "\/pmi\/report\/imandatepending",
                        "Menu_Path": "2\/11\/167"
                    },
                    {
                        "Menu_Id": 168,
                        "Menu_Name": "iMandate Registration Report",
                        "Component_Key": "\/pmi\/report\/imandateregreport",
                        "Menu_Path": "2\/11\/168"
                    },
                    {
                        "Menu_Id": 169,
                        "Menu_Name": "Renewal Reminder Deposit",
                        "Component_Key": "\/pmi\/report\/renewaldeposit",
                        "Menu_Path": "2\/11\/169"
                    },
                    {
                        "Menu_Id": 170,
                        "Menu_Name": "SIP Renewal Reminder",
                        "Component_Key": "\/pmi\/report\/siprenewal",
                        "Menu_Path": "2\/11\/170"
                    },
                    {
                        "Menu_Id": 171,
                        "Menu_Name": "Status Report",
                        "Component_Key": "\/pmi\/report\/statusreport",
                        "Menu_Path": "2\/11\/171"
                    },
                    {
                        "Menu_Id": 172,
                        "Menu_Name": "CPR Report",
                        "Component_Key": "\/pmi\/report\/cprreport",
                        "Menu_Path": "2\/11\/172"
                    },
                    {
                        "Menu_Id": 173,
                        "Menu_Name": "DigiTrade Activation Report",
                        "Component_Key": "\/pmi\/report\/digitradereport",
                        "Menu_Path": "2\/11\/173"
                    },
                    {
                        "Menu_Id": 174,
                        "Menu_Name": "MF Investor Portfolio",
                        "Component_Key": "\/pmi\/report\/mfportfolio",
                        "Menu_Path": "2\/11\/174"
                    },
                    {
                        "Menu_Id": 175,
                        "Menu_Name": "Social Media\/Web Lead",
                        "Component_Key": "\/pmi\/report\/socialleads",
                        "Menu_Path": "2\/11\/175"
                    },
                    {
                        "Menu_Id": 176,
                        "Menu_Name": "STRI Registration",
                        "Component_Key": "\/pmi\/report\/stridashboard",
                        "Menu_Path": "2\/11\/176"
                    },
                    {
                        "Menu_Id": 177,
                        "Menu_Name": "GIP Analyser",
                        "Component_Key": "\/pmi\/report\/gipanalyser",
                        "Menu_Path": "2\/11\/177"
                    },
                    {
                        "Menu_Id": 178,
                        "Menu_Name": "Ack Request Report",
                        "Component_Key": "\/pmi\/report\/ackreqreport",
                        "Menu_Path": "2\/11\/178"
                    },
                    {
                        "Menu_Id": 179,
                        "Menu_Name": "Common Info. Reports",
                        "Component_Key": "\/pmi\/report\/commoninfo",
                        "Menu_Path": "2\/11\/179"
                    },
                    {
                        "Menu_Id": 180,
                        "Menu_Name": "FD Interest Rate Reports",
                        "Component_Key": "\/pmi\/report\/fdinterest",
                        "Menu_Path": "2\/11\/180"
                    },
                    {
                        "Menu_Id": 181,
                        "Menu_Name": "SGB Status Report",
                        "Component_Key": "\/pmi\/report\/sgbstatus",
                        "Menu_Path": "2\/11\/181"
                    },
                    {
                        "Menu_Id": 182,
                        "Menu_Name": "Client Count Report",
                        "Component_Key": "\/pmi\/report\/clientcount",
                        "Menu_Path": "2\/11\/182"
                    }
                ]
            }
        ]
    },
    {
        "Menu_Id": 3,
        "Menu_Name": "Courier",
        "SubMenus": [
            {
                "Menu_Id": 12,
                "Menu_Name": "Entry",
                "Menu_Path": "3\/12",
                "Children": [
                    {
                        "Menu_Id": 183,
                        "Menu_Name": "Courier Inward Entry",
                        "Component_Key": "\/courier\/entry\/inwardentry",
                        "Menu_Path": "3\/12\/183"
                    },
                    {
                        "Menu_Id": 184,
                        "Menu_Name": "Courier Inward Received Entry",
                        "Component_Key": "\/courier\/entry\/receivedentry",
                        "Menu_Path": "3\/12\/184"
                    },
                    {
                        "Menu_Id": 185,
                        "Menu_Name": "Courier Outward Entry\/Updation",
                        "Component_Key": "\/courier\/entry\/outwardentry",
                        "Menu_Path": "3\/12\/185"
                    },
                    {
                        "Menu_Id": 186,
                        "Menu_Name": "Courier Outward POD Entry",
                        "Component_Key": "\/courier\/entry\/podentry",
                        "Menu_Path": "3\/12\/186"
                    },
                    {
                        "Menu_Id": 187,
                        "Menu_Name": "Courier Return Entry",
                        "Component_Key": "\/courier\/entry\/returnentry",
                        "Menu_Path": "3\/12\/187"
                    },
                    {
                        "Menu_Id": 188,
                        "Menu_Name": "Outward Billing Entry",
                        "Component_Key": "\/courier\/entry\/billingentry",
                        "Menu_Path": "3\/12\/188"
                    }
                ]
            },
            {
                "Menu_Id": 13,
                "Menu_Name": "Report",
                "Menu_Path": "3\/13",
                "Children": [
                    {
                        "Menu_Id": 189,
                        "Menu_Name": "Courier Inward Reports",
                        "Component_Key": "\/courier\/report\/inwardreport",
                        "Menu_Path": "3\/13\/189"
                    },
                    {
                        "Menu_Id": 190,
                        "Menu_Name": "Courier Outward Cancellation",
                        "Component_Key": "\/courier\/report\/outwardcancel",
                        "Menu_Path": "3\/13\/190"
                    },
                    {
                        "Menu_Id": 191,
                        "Menu_Name": "Courier Outward Reports",
                        "Component_Key": "\/courier\/report\/outwardreport",
                        "Menu_Path": "3\/13\/191"
                    },
                    {
                        "Menu_Id": 192,
                        "Menu_Name": "Courier Return\/Cancel Reports",
                        "Component_Key": "\/courier\/report\/returnreport",
                        "Menu_Path": "3\/13\/192"
                    }
                ]
            }
        ]
    },
    {
        "Menu_Id": 4,
        "Menu_Name": "NRI",
        "SubMenus": [
            {
                "Menu_Id": 14,
                "Menu_Name": "Entry",
                "Menu_Path": "4\/14",
                "Children": [
                    {
                        "Menu_Id": 193,
                        "Menu_Name": "Data Acquisition Entry",
                        "Component_Key": "\/nri\/entry\/dataacquisition",
                        "Menu_Path": "4\/14\/193"
                    }
                ]
            },
            {
                "Menu_Id": 15,
                "Menu_Name": "Report",
                "Menu_Path": "4\/15",
                "Children": [
                    {
                        "Menu_Id": 194,
                        "Menu_Name": "Data Acquisition Report",
                        "Component_Key": "\/nri\/report\/dataacquisition",
                        "Menu_Path": "4\/15\/194"
                    }
                ]
            }
        ]
    },
    {
        "Menu_Id": 5,
        "Menu_Name": "HR",
        "SubMenus": [
            {
                "Menu_Id": 16,
                "Menu_Name": "Entry",
                "Menu_Path": "5\/16",
                "Children": [
                    {
                        "Menu_Id": 195,
                        "Menu_Name": "Employee Attendance Entry",
                        "Component_Key": "\/hr\/entry\/attendance",
                        "Menu_Path": "5\/16\/195"
                    },
                    {
                        "Menu_Id": 196,
                        "Menu_Name": "Employee Internal Transfer Entry",
                        "Component_Key": "\/hr\/entry\/transfer",
                        "Menu_Path": "5\/16\/196"
                    },
                    {
                        "Menu_Id": 197,
                        "Menu_Name": "Employee Resigned Entry",
                        "Component_Key": "\/hr\/entry\/resigned",
                        "Menu_Path": "5\/16\/197"
                    },
                    {
                        "Menu_Id": 198,
                        "Menu_Name": "New Employee Entry",
                        "Component_Key": "\/hr\/entry\/newemployee",
                        "Menu_Path": "5\/16\/198"
                    }
                ]
            },
            {
                "Menu_Id": 17,
                "Menu_Name": "Report",
                "Menu_Path": "5\/17",
                "Children": [
                    {
                        "Menu_Id": 199,
                        "Menu_Name": "Employee Attendance Report",
                        "Component_Key": "\/hr\/report\/attendance",
                        "Menu_Path": "5\/17\/199"
                    },
                    {
                        "Menu_Id": 200,
                        "Menu_Name": "Employee Internal Transfer Report",
                        "Component_Key": "\/hr\/report\/transfer",
                        "Menu_Path": "5\/17\/200"
                    },
                    {
                        "Menu_Id": 201,
                        "Menu_Name": "Employee Resigned Report",
                        "Component_Key": "\/hr\/report\/resigned",
                        "Menu_Path": "5\/17\/201"
                    },
                    {
                        "Menu_Id": 202,
                        "Menu_Name": "New Employee Report",
                        "Component_Key": "\/hr\/report\/newemployee",
                        "Menu_Path": "5\/17\/202"
                    },
                    {
                        "Menu_Id": 203,
                        "Menu_Name": "Form-Q Attendance Register",
                        "Component_Key": "\/hr\/report\/formq",
                        "Menu_Path": "5\/17\/203"
                    },
                    {
                        "Menu_Id": 204,
                        "Menu_Name": "Voucher Employee Report",
                        "Component_Key": "\/hr\/report\/voucher",
                        "Menu_Path": "5\/17\/204"
                    }
                ]
            }
        ]
    },
    {
        "Menu_Id": 6,
        "Menu_Name": "Insurance",
        "SubMenus": [
            {
                "Menu_Id": 18,
                "Menu_Name": "Entry",
                "Menu_Path": "6\/18",
                "Children": [
                    {
                        "Menu_Id": 205,
                        "Menu_Name": "Daywise Report",
                        "Component_Key": "\/insurance\/report\/daywise",
                        "Menu_Path": "6\/18\/205"
                    },
                    {
                        "Menu_Id": 206,
                        "Menu_Name": "Fresh Entry",
                        "Component_Key": "\/insurance\/entry\/fresh",
                        "Menu_Path": "6\/18\/206"
                    },
                    {
                        "Menu_Id": 207,
                        "Menu_Name": "GI Claim Entry",
                        "Component_Key": "\/insurance\/entry\/giclaim",
                        "Menu_Path": "6\/18\/207"
                    },
                    {
                        "Menu_Id": 208,
                        "Menu_Name": "Renewal Entry",
                        "Component_Key": "\/insurance\/entry\/renewal",
                        "Menu_Path": "6\/18\/208"
                    },
                    {
                        "Menu_Id": 209,
                        "Menu_Name": "EBI Website",
                        "Component_Key": "\/insurance\/entry\/ebi",
                        "Menu_Path": "6\/18\/209"
                    },
                    {
                        "Menu_Id": 210,
                        "Menu_Name": "Application Re-Entry Process",
                        "Component_Key": "\/insurance\/entry\/reentry",
                        "Menu_Path": "6\/18\/210"
                    },
                    {
                        "Menu_Id": 211,
                        "Menu_Name": "Service Request Entry",
                        "Component_Key": "\/insurance\/entry\/service",
                        "Menu_Path": "6\/18\/211"
                    }
                ]
            },
            {
                "Menu_Id": 19,
                "Menu_Name": "Report",
                "Menu_Path": "6\/19",
                "Children": [
                    {
                        "Menu_Id": 212,
                        "Menu_Name": "GI Claim Report",
                        "Component_Key": "\/insurance\/report\/giclaim",
                        "Menu_Path": "6\/19\/212"
                    },
                    {
                        "Menu_Id": 213,
                        "Menu_Name": "Individual Ranking Report",
                        "Component_Key": "\/insurance\/report\/ranking",
                        "Menu_Path": "6\/19\/213"
                    },
                    {
                        "Menu_Id": 214,
                        "Menu_Name": "Insurance Daywise\/Cancellation",
                        "Component_Key": "\/insurance\/report\/daywisecancel",
                        "Menu_Path": "6\/19\/214"
                    },
                    {
                        "Menu_Id": 215,
                        "Menu_Name": "Inward Detail Report",
                        "Component_Key": "\/insurance\/report\/inwarddetail",
                        "Menu_Path": "6\/19\/215"
                    },
                    {
                        "Menu_Id": 216,
                        "Menu_Name": "Inward Pending Only",
                        "Component_Key": "\/insurance\/report\/inwardpending",
                        "Menu_Path": "6\/19\/216"
                    },
                    {
                        "Menu_Id": 217,
                        "Menu_Name": "Inward Completed - App Pending",
                        "Component_Key": "\/insurance\/report\/apppending",
                        "Menu_Path": "6\/19\/217"
                    },
                    {
                        "Menu_Id": 218,
                        "Menu_Name": "Inward Completed - App Completed",
                        "Component_Key": "\/insurance\/report\/appcompleted",
                        "Menu_Path": "6\/19\/218"
                    },
                    {
                        "Menu_Id": 219,
                        "Menu_Name": "Application Daywise Report",
                        "Component_Key": "\/insurance\/report\/appdaywise",
                        "Menu_Path": "6\/19\/219"
                    },
                    {
                        "Menu_Id": 220,
                        "Menu_Name": "Cancellation Report",
                        "Component_Key": "\/insurance\/report\/cancellation",
                        "Menu_Path": "6\/19\/220"
                    },
                    {
                        "Menu_Id": 221,
                        "Menu_Name": "Other Report",
                        "Component_Key": "\/insurance\/report\/other",
                        "Menu_Path": "6\/19\/221"
                    },
                    {
                        "Menu_Id": 222,
                        "Menu_Name": "Renewal Credited",
                        "Component_Key": "\/insurance\/report\/renewalcredited",
                        "Menu_Path": "6\/19\/222"
                    },
                    {
                        "Menu_Id": 223,
                        "Menu_Name": "FYR Report",
                        "Component_Key": "\/insurance\/report\/fyr",
                        "Menu_Path": "6\/19\/223"
                    },
                    {
                        "Menu_Id": 224,
                        "Menu_Name": "ECS Rejection Report",
                        "Component_Key": "\/insurance\/report\/ecsrejection",
                        "Menu_Path": "6\/19\/224"
                    },
                    {
                        "Menu_Id": 225,
                        "Menu_Name": "InForce Status Report",
                        "Component_Key": "\/insurance\/report\/inforce",
                        "Menu_Path": "6\/19\/225"
                    },
                    {
                        "Menu_Id": 226,
                        "Menu_Name": "Online Ack No",
                        "Component_Key": "\/insurance\/report\/ackno",
                        "Menu_Path": "6\/19\/226"
                    },
                    {
                        "Menu_Id": 227,
                        "Menu_Name": "IEP Cust ID Policy Wise",
                        "Component_Key": "\/insurance\/report\/ieppolicy",
                        "Menu_Path": "6\/19\/227"
                    },
                    {
                        "Menu_Id": 228,
                        "Menu_Name": "Need Analyser Pending",
                        "Component_Key": "\/insurance\/report\/analyserpending",
                        "Menu_Path": "6\/19\/228"
                    },
                    {
                        "Menu_Id": 229,
                        "Menu_Name": "Need Analyser Report",
                        "Component_Key": "\/insurance\/report\/analyserreport",
                        "Menu_Path": "6\/19\/229"
                    },
                    {
                        "Menu_Id": 230,
                        "Menu_Name": "IEP Cust ID Renewal Wise",
                        "Component_Key": "\/insurance\/report\/ieprenewal",
                        "Menu_Path": "6\/19\/230"
                    },
                    {
                        "Menu_Id": 231,
                        "Menu_Name": "Insurance Inward Report",
                        "Component_Key": "\/insurance\/report\/inwardreport",
                        "Menu_Path": "6\/19\/231"
                    },
                    {
                        "Menu_Id": 232,
                        "Menu_Name": "Persistency Report",
                        "Component_Key": "\/insurance\/report\/persistency",
                        "Menu_Path": "6\/19\/232"
                    },
                    {
                        "Menu_Id": 233,
                        "Menu_Name": "Insurance Query Report",
                        "Component_Key": "\/insurance\/report\/query",
                        "Menu_Path": "6\/19\/233"
                    },
                    {
                        "Menu_Id": 234,
                        "Menu_Name": "Life Insurance - Comprehensive",
                        "Component_Key": "\/insurance\/report\/comprehensive",
                        "Menu_Path": "6\/19\/234"
                    },
                    {
                        "Menu_Id": 235,
                        "Menu_Name": "Renewal Reminder",
                        "Component_Key": "\/insurance\/report\/reminder",
                        "Menu_Path": "6\/19\/235"
                    },
                    {
                        "Menu_Id": 236,
                        "Menu_Name": "Service Request Report",
                        "Component_Key": "\/insurance\/report\/servicereport",
                        "Menu_Path": "6\/19\/236"
                    },
                    {
                        "Menu_Id": 237,
                        "Menu_Name": "Waiting for Scanning",
                        "Component_Key": "\/insurance\/report\/waitscan",
                        "Menu_Path": "6\/19\/237"
                    },
                    {
                        "Menu_Id": 238,
                        "Menu_Name": "Waiting for AV Upload",
                        "Component_Key": "\/insurance\/report\/waitav",
                        "Menu_Path": "6\/19\/238"
                    },
                    {
                        "Menu_Id": 239,
                        "Menu_Name": "Waiting for Receipt scanning",
                        "Component_Key": "\/insurance\/report\/waitreceipt",
                        "Menu_Path": "6\/19\/239"
                    }
                ]
            }
        ]
    },
    {
        "Menu_Id": 7,
        "Menu_Name": "AlternateChannel",
        "SubMenus": [
            {
                "Menu_Id": 20,
                "Menu_Name": "Entry",
                "Menu_Path": "7\/20",
                "Children": [
                    {
                        "Menu_Id": 240,
                        "Menu_Name": "Subscriber Change Request",
                        "Component_Key": "\/alternatechannel\/entry\/subscriberchange",
                        "Menu_Path": "7\/20\/240"
                    },
                    {
                        "Menu_Id": 241,
                        "Menu_Name": "Subscriber Contribution",
                        "Component_Key": "\/alternatechannel\/entry\/contribution",
                        "Menu_Path": "7\/20\/241"
                    },
                    {
                        "Menu_Id": 242,
                        "Menu_Name": "Subscriber Inward Entry",
                        "Component_Key": "\/alternatechannel\/entry\/inward",
                        "Menu_Path": "7\/20\/242"
                    },
                    {
                        "Menu_Id": 243,
                        "Menu_Name": "Subscriber Tier II Reg",
                        "Component_Key": "\/alternatechannel\/entry\/tier2reg",
                        "Menu_Path": "7\/20\/243"
                    },
                    {
                        "Menu_Id": 244,
                        "Menu_Name": "Pran Shifting Data Upload",
                        "Component_Key": "\/alternatechannel\/entry\/pranupload",
                        "Menu_Path": "7\/20\/244"
                    },
                    {
                        "Menu_Id": 245,
                        "Menu_Name": "AP CUB Brokerage Upload",
                        "Component_Key": "\/alternatechannel\/entry\/cubupload",
                        "Menu_Path": "7\/20\/245"
                    },
                    {
                        "Menu_Id": 246,
                        "Menu_Name": "AP Exchange Code Update",
                        "Component_Key": "\/alternatechannel\/entry\/exchangeupdate",
                        "Menu_Path": "7\/20\/246"
                    },
                    {
                        "Menu_Id": 247,
                        "Menu_Name": "Business Partner Master",
                        "Component_Key": "\/alternatechannel\/entry\/partnermaster",
                        "Menu_Path": "7\/20\/247"
                    },
                    {
                        "Menu_Id": 248,
                        "Menu_Name": "Corporate Charges Entry",
                        "Component_Key": "\/alternatechannel\/entry\/corpcharges",
                        "Menu_Path": "7\/20\/248"
                    },
                    {
                        "Menu_Id": 249,
                        "Menu_Name": "Corporate Reg Entry",
                        "Component_Key": "\/alternatechannel\/entry\/corpreg",
                        "Menu_Path": "7\/20\/249"
                    },
                    {
                        "Menu_Id": 250,
                        "Menu_Name": "Corporate Reg Update",
                        "Component_Key": "\/alternatechannel\/entry\/corpupdate",
                        "Menu_Path": "7\/20\/250"
                    },
                    {
                        "Menu_Id": 251,
                        "Menu_Name": "Advertisement Upload",
                        "Component_Key": "\/alternatechannel\/entry\/advupload",
                        "Menu_Path": "7\/20\/251"
                    },
                    {
                        "Menu_Id": 252,
                        "Menu_Name": "JOB PROCESS",
                        "Component_Key": "\/alternatechannel\/entry\/jobprocess",
                        "Menu_Path": "7\/20\/252"
                    },
                    {
                        "Menu_Id": 253,
                        "Menu_Name": "NPS Charges\/Sharing Entry",
                        "Component_Key": "\/alternatechannel\/entry\/npscharges",
                        "Menu_Path": "7\/20\/253"
                    },
                    {
                        "Menu_Id": 254,
                        "Menu_Name": "NPS PAN Change",
                        "Component_Key": "\/alternatechannel\/entry\/npspan",
                        "Menu_Path": "7\/20\/254"
                    },
                    {
                        "Menu_Id": 255,
                        "Menu_Name": "PAN-Price Link Entry",
                        "Component_Key": "\/alternatechannel\/entry\/panlink",
                        "Menu_Path": "7\/20\/255"
                    },
                    {
                        "Menu_Id": 256,
                        "Menu_Name": "AP Brokerage Detail Update",
                        "Component_Key": "\/alternatechannel\/entry\/apbrokerage",
                        "Menu_Path": "7\/20\/256"
                    }
                ]
            },
            {
                "Menu_Id": 21,
                "Menu_Name": "Report",
                "Menu_Path": "7\/21",
                "Children": [
                    {
                        "Menu_Id": 257,
                        "Menu_Name": "PFRDA NPS Daywise Report",
                        "Component_Key": "\/alternatechannel\/report\/npsdaywise",
                        "Menu_Path": "7\/21\/257"
                    },
                    {
                        "Menu_Id": 258,
                        "Menu_Name": "Payin Process",
                        "Component_Key": "\/alternatechannel\/report\/payin",
                        "Menu_Path": "7\/21\/258"
                    },
                    {
                        "Menu_Id": 259,
                        "Menu_Name": "Payin Processed Report",
                        "Component_Key": "\/alternatechannel\/report\/payinreport",
                        "Menu_Path": "7\/21\/259"
                    },
                    {
                        "Menu_Id": 260,
                        "Menu_Name": "ITR Receipt Entry",
                        "Component_Key": "\/alternatechannel\/report\/itrreceipt",
                        "Menu_Path": "7\/21\/260"
                    },
                    {
                        "Menu_Id": 261,
                        "Menu_Name": "ITR Status & Image Upload",
                        "Component_Key": "\/alternatechannel\/report\/itrupload",
                        "Menu_Path": "7\/21\/261"
                    },
                    {
                        "Menu_Id": 262,
                        "Menu_Name": "Pran Shifting Data Report",
                        "Component_Key": "\/alternatechannel\/report\/pranreport",
                        "Menu_Path": "7\/21\/262"
                    },
                    {
                        "Menu_Id": 263,
                        "Menu_Name": "AP SMD Data",
                        "Component_Key": "\/alternatechannel\/report\/smddata",
                        "Menu_Path": "7\/21\/263"
                    },
                    {
                        "Menu_Id": 264,
                        "Menu_Name": "Brokerage Details Report",
                        "Component_Key": "\/alternatechannel\/report\/brokerage",
                        "Menu_Path": "7\/21\/264"
                    },
                    {
                        "Menu_Id": 265,
                        "Menu_Name": "Partner Corporate Report",
                        "Component_Key": "\/alternatechannel\/report\/partnercorp",
                        "Menu_Path": "7\/21\/265"
                    },
                    {
                        "Menu_Id": 266,
                        "Menu_Name": "Partner Master Report",
                        "Component_Key": "\/alternatechannel\/report\/partnermasterreport",
                        "Menu_Path": "7\/21\/266"
                    },
                    {
                        "Menu_Id": 267,
                        "Menu_Name": "Partner Enrolled Summary",
                        "Component_Key": "\/alternatechannel\/report\/partnersummary",
                        "Menu_Path": "7\/21\/267"
                    },
                    {
                        "Menu_Id": 268,
                        "Menu_Name": "Partner Registration Report",
                        "Component_Key": "\/alternatechannel\/report\/partnerreg",
                        "Menu_Path": "7\/21\/268"
                    },
                    {
                        "Menu_Id": 269,
                        "Menu_Name": "Partner Report",
                        "Component_Key": "\/alternatechannel\/report\/partner",
                        "Menu_Path": "7\/21\/269"
                    },
                    {
                        "Menu_Id": 270,
                        "Menu_Name": "Business Detail Upload",
                        "Component_Key": "\/alternatechannel\/report\/bizupload",
                        "Menu_Path": "7\/21\/270"
                    },
                    {
                        "Menu_Id": 271,
                        "Menu_Name": "Corporate Summary Report",
                        "Component_Key": "\/alternatechannel\/report\/corpsummary",
                        "Menu_Path": "7\/21\/271"
                    },
                    {
                        "Menu_Id": 272,
                        "Menu_Name": "CUB-Corporate Upload",
                        "Component_Key": "\/alternatechannel\/report\/cubcorpupload",
                        "Menu_Path": "7\/21\/272"
                    },
                    {
                        "Menu_Id": 273,
                        "Menu_Name": "DigiTrade Summary Report",
                        "Component_Key": "\/alternatechannel\/report\/digitrade",
                        "Menu_Path": "7\/21\/273"
                    },
                    {
                        "Menu_Id": 274,
                        "Menu_Name": "DP Referral Link Gen",
                        "Component_Key": "\/alternatechannel\/report\/dplink",
                        "Menu_Path": "7\/21\/274"
                    },
                    {
                        "Menu_Id": 275,
                        "Menu_Name": "Adv View\/Remove Report",
                        "Component_Key": "\/alternatechannel\/report\/advview",
                        "Menu_Path": "7\/21\/275"
                    },
                    {
                        "Menu_Id": 276,
                        "Menu_Name": "NPS Bank QR Approval",
                        "Component_Key": "\/alternatechannel\/report\/npsqr",
                        "Menu_Path": "7\/21\/276"
                    },
                    {
                        "Menu_Id": 277,
                        "Menu_Name": "NPS Charges\/Sharing Report",
                        "Component_Key": "\/alternatechannel\/report\/npssharing",
                        "Menu_Path": "7\/21\/277"
                    },
                    {
                        "Menu_Id": 278,
                        "Menu_Name": "NPS Email Status",
                        "Component_Key": "\/alternatechannel\/report\/npsemail",
                        "Menu_Path": "7\/21\/278"
                    },
                    {
                        "Menu_Id": 279,
                        "Menu_Name": "NPS Online Reg Report",
                        "Component_Key": "\/alternatechannel\/report\/npsonline",
                        "Menu_Path": "7\/21\/279"
                    },
                    {
                        "Menu_Id": 280,
                        "Menu_Name": "NPS Registration Report",
                        "Component_Key": "\/alternatechannel\/report\/npsreg",
                        "Menu_Path": "7\/21\/280"
                    },
                    {
                        "Menu_Id": 281,
                        "Menu_Name": "NPS Stage Status Report",
                        "Component_Key": "\/alternatechannel\/report\/npsstage",
                        "Menu_Path": "7\/21\/281"
                    },
                    {
                        "Menu_Id": 282,
                        "Menu_Name": "PAN-MIS Report",
                        "Component_Key": "\/alternatechannel\/report\/panmis",
                        "Menu_Path": "7\/21\/282"
                    },
                    {
                        "Menu_Id": 283,
                        "Menu_Name": "PAN-Price Link Report",
                        "Component_Key": "\/alternatechannel\/report\/panlinkreport",
                        "Menu_Path": "7\/21\/283"
                    }
                ]
            }
        ]
    }
]