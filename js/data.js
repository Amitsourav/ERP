window.D = {};

D.modules = [
{id:'students',name:'Student management',icon:'user',scene:'gate',demo:'profile',
tag:'Registration to alumni, with APAAR, UDISE+ and RTE built into every profile.',
intro:'One complete, compliant record for every child: from the first online registration through transfer certificates and alumni, with a single timeline of everything that happens in between.',
groups:[
 {t:'Registration and enrolment',i:['Online registration form with fields each school can customise','Document upload: Aadhaar, birth certificate, TC, photos, caste, income and disability certificates, blood group report','Unique student ID with school prefix','APAAR ID integration, mandatory for CBSE from 2024','UDISE+ student tracking for the annual government submission','Sibling linking, auto-detected from the same parent phone or Aadhaar','Class and section allocation, manual or auto-balanced by gender','Duplicate detection across schools']},
 {t:'Student profile',i:['Personal, family and address details with PIN-code auto-fill','Medical: allergies, chronic conditions, emergency contact, doctor','CWSN details with UDID and needed accommodations','RTE flag with EWS/DG category and reimbursement tracking','NRI and foreign student documents','Orphan, single parent and legal guardian records','One chronological timeline: attendance, fees, exams, milestones']},
 {t:'Classes and sections',i:['Academic years, Pre-Nursery to Class 12','Unlimited sections with capacity limits','House system for inter-house competitions','Bulk or individual promotion and detention rules','Multi-board class naming and grading']},
 {t:'Transfer certificates and alumni',i:['Auto-generated TC on school letterhead with sequential numbering','TC in Hindi, English or a regional language','QR code so anyone can verify a TC online','Fee dues noted on TC, never withheld (RTE Section 5(1))','Character and migration certificates','Alumni directory with career updates and events']},
 {t:'Search and bulk actions',i:['Search by name, admission number, roll number, phone, Aadhaar or APAAR ID','Filters by gender, category, RTE, CWSN, transport, hostel, blood group, house','Bulk promote, change section, apply fees or message filtered students','Export to Excel or PDF']}],
flow:[['Parent fills the online form','Documents uploaded from a phone, no school visit needed.'],['School verifies and admits','Admission number, roll number and APAAR ID assigned.'],['Section allocated','Auto-balanced by capacity and gender, or set by the admin.'],['Parent gets WhatsApp','Welcome message with class, section and app login.'],['Timeline builds itself','Every attendance mark, fee and result joins the child\'s story.']],
wa:[['Student enrolled','Welcome! Amit is now enrolled in Class 6-B at Greenfield School.'],['TC issued','Amit\'s Transfer Certificate (TC No 2027/114) is ready. Download: link'],['Section changed','Amit has been moved to Class 6-C.'],['Promotion','Congratulations! Amit has been promoted to Class 7.'],['Document pending','Reminder: please upload the birth certificate for Amit. Upload: link']],
rules:[['APAAR ID','Aadhaar-linked academic ID for every student','Auto-generate and track'],['UDISE+','Annual student data submission','Export in UDISE+ format'],['RTE Act','25% EWS/DG admission, no detention for Class 1 to 8','RTE flag and quota tracking'],['DPDP Act','Student data privacy and parental consent','Consent management and encryption'],['CBSE affiliation','Student-teacher ratio 1:40, class strength max 40','Capacity alerts'],['POCSO','Child safety compliance','Incident reporting']]},

{id:'fees',name:'Fee management',icon:'rupee',scene:'office',demo:'fee',
tag:'50+ fee heads, 14 concession types and collection that reconciles itself.',
intro:'Every way a parent pays, every rule a state imposes and every receipt the tax department expects, handled automatically. Reminders go out on time and always stay within what the law allows.',
groups:[
 {t:'Fee structure',i:['50+ configurable fee heads: tuition, admission, development, labs, activities, transport, hostel, uniform, exams and more','Monthly, quarterly, half-yearly, annual or one-time frequency','Fee structures per class, category and board','Instalment plans with due dates','Late fee rules with grace periods and caps','Sibling discounts applied automatically','Mid-year admission pro-rating and distance-based transport slabs']},
 {t:'14 concession categories',i:['RTE 25% quota and EWS beyond RTE','SC/ST and OBC scholarships','Merit and sports scholarships','Staff children and sibling discounts','CWSN, single parent and orphan support','Defence and police, hardship relief, management quota','Government schemes with National Scholarship Portal integration','Approval workflow: teacher to principal to management']},
 {t:'Collection',i:['Cash, cheque, DD, UPI QR, NEFT and RTGS','Online gateways: Razorpay, PayU, Cashfree','Virtual account per student for auto-reconciliation','Auto-debit for recurring fees and EMI for annual fees','Partial and advance payments','Receipts with GSTIN, 80C note, school seal and QR verification','Receipts on WhatsApp, stored for 8 years']},
 {t:'Defaulters, within the law',i:['Real-time collection dashboard','Aging list by class, section and amount','Escalating reminders on day -7, 0, 7, 15 and 30','Never withholds TC, expels or publicly shames, as courts require','Never blocks board exam registration or classroom access']},
 {t:'Compliance and accounts',i:['Cheque bounce register and Section 138 legal notices','GST rules: core education exempt, coaching and add-ons taxable','State fee regulation rules for Maharashtra, Tamil Nadu, Rajasthan, Karnataka, Gujarat and Delhi','Fee increase calculator that respects state caps','Tally integration: XML export, ledger mapping, Tally Prime sync','Refund workflow and Section 80C certificates']}],
flow:[['Fee structure set once','Copy last year\'s with a % increase, checked against your state\'s cap.'],['Concessions applied','Sibling and category discounts calculated automatically.'],['Parents pay their way','UPI, card, NEFT, cheque or cash, all reconciled.'],['Receipt on WhatsApp','Instant, GST-ready, with a verification QR.'],['Reminders run themselves','A polite, legally safe reminder ladder for dues.']],
wa:[['7 days before due','Fee of Rs 12,500 for Amit is due on 10 Jan. Pay: link'],['Due today','Fee of Rs 12,500 is due today. Pay now: link'],['Overdue day 7','Fee is overdue by 7 days. A late fee of Rs 100 applies. Pay: link'],['Payment received','Rs 12,500 received for Amit. Receipt: PDF. Balance: Rs 0.'],['Cheque bounced','Cheque No 004512 has been dishonoured. Please pay another way within 7 days.'],['Concession approved','Fee concession of 10% approved for Amit under the sibling category.']],
rules:[['RTE Section 5(1)','TC cannot be withheld for fee dues','Dues noted on TC only'],['Section 138 NI Act','Cheque bounce notice within 30 days','Notice generation and countdown'],['GST (12/2017)','Core school education is exempt','GST flag per fee head'],['Income Tax','Receipts kept 8 years; 80C on tuition','Archive and 80C certificate'],['State fee acts','Caps and approvals vary by state','State-wise fee rules']]},

{id:'attendance',name:'Attendance',icon:'check',scene:'gate',demo:'attendance',
tag:'Class, section or period-wise, by teacher, biometric, RFID, QR or bus GPS.',
intro:'Attendance in seconds, the way your school prefers to take it. Parents know by 9:30 AM, and the board-exam 75% rule is watched for you all year.',
groups:[
 {t:'Student attendance',i:['Class-wise, section-wise and period-wise marking','Manual on app or web, biometric (ZKTeco, Mantra, face), RFID card tap, QR scan, or GPS on the bus','Period-wise attendance catches skipped classes','Half-day marking for late arrival and early departure','Present, Absent, Late, Half-day, On-leave, Holiday, Suspended']},
 {t:'Leave',i:['Parents apply for leave in the app','Teacher and admin approval','Medical certificate for leave over 3 days','Approved leave auto-marks attendance']},
 {t:'Staff attendance',i:['Biometric or manual for teachers and staff','Shift management for multi-shift schools','Leave balances: CL, SL, EL, maternity, paternity, comp-off','Substitute teacher assigned when a teacher is absent']},
 {t:'Real-life edge cases',i:['Configurable grace period for late arrivals','Early pickup with gate pass and parent approval','Festival-optional holidays','Weather and pollution closures in bulk','Teacher lock after submission and audit of changes','Proxy prevention with biometric and rotating QR codes']},
 {t:'Reports and alerts',i:['Daily summary by class and school','Live attendance percentage for every student','Day-of-week and post-holiday patterns','Board-exam eligibility tracker below 75% (60% for sports students)']}],
flow:[['Teacher taps once','Everyone present by default; tap only the absentees.'],['Locked and logged','Changes after submission need admin approval.'],['Parents told by 9:30 AM','Absent students\' parents get WhatsApp right away.'],['Patterns spotted','Mondays, post-holiday dips and skipped periods.'],['75% watched all year','Alerts at 80% so no child misses a board exam.']],
wa:[['Student absent','Amit is absent today (12 Jan). If unplanned, please inform the school.'],['Weekly summary','Amit\'s attendance this week: 4/5 days (80%). Monthly: 85%.'],['Below 80% warning','Amit\'s attendance is 78%. A minimum of 75% is needed for board exams.'],['Leave approved','Leave approved for Amit from 14 to 16 Jan.']],
rules:[['CBSE','75% minimum for board exams (Class 9 to 12)','Auto-alert at 80%'],['CBSE','60% for sports students','Sports student flag'],['RTE Section 16','No expulsion for low attendance (Class 1 to 8)','Blocks expulsion'],['UDISE+','Annual attendance data','UDISE+ export']]},

{id:'exams',name:'Exams and report cards',icon:'exam',scene:'exam',demo:'grade',
tag:'From exam setup to CBSE, ICSE, state and NEP 2020 holistic report cards.',
intro:'Set up exams once, let teachers enter marks on their phones, and publish beautiful, board-correct report cards in every language your parents read.',
groups:[
 {t:'Exam setup',i:['Unit tests, mid-term, annual, pre-board, internal assessment and board exams','Schedules with date, time, room and invigilator','Subject-wise max and passing marks','CBSE 9-point, ICSE percentage, state board and custom grading','Weightage settings, co-scholastic areas and discipline grades']},
 {t:'Assessment by stage',i:['Classes 1 to 5: no formal exams, descriptive indicators and portfolios','Classes 6 to 8: periodic tests, notebooks, half-yearly and yearly exams','Classes 9 and 10: 20 internal marks plus an 80-mark board exam','Classes 11 and 12: theory and practical split by subject','ICSE: percentage-based with English language and literature papers']},
 {t:'Marks entry',i:['Teachers enter marks on web or app, or upload Excel','Lock after deadline, re-open with approval','Absent, exempted and medical marking','Teacher enters, HoD verifies, admin locks','CWSN accommodations: extra time, scribe, large print']},
 {t:'Report cards',i:['CBSE-format report cards generated automatically','ICSE and state formats','NEP 2020 holistic progress card with self, peer and parent assessment','Hindi, English and regional languages','Bulk PDF, print, email and WhatsApp sharing','Never withheld for fee dues']},
 {t:'Results, papers and special cases',i:['Toppers, averages, pass % and class comparisons','Year-over-year trends and score distribution','Bloom\'s taxonomy analysis of question papers','Question bank and blueprint-based paper generation','Compartment and supplementary exams, revaluation, grace marks','Board registration and admit cards']}],
flow:[['Exam scheduled','Timetable, rooms and invigilators shared with everyone.'],['Marks entered','On a phone in the staff room, verified by the HoD.'],['Locked and analysed','Toppers, gaps and teacher comparisons appear.'],['Report cards generated','Board-correct, in the parent\'s language.'],['Shared on WhatsApp','Parents download the PDF in one tap.']],
wa:[['Schedule published','Exam schedule for Term 1 is published. View: link'],['Exam tomorrow','Reminder: Science exam tomorrow at 9 AM in Room 12. Bring a geometry box.'],['Results declared','Amit\'s Term 1 results are available. View: link'],['Report card ready','Amit\'s report card is ready. Download: PDF'],['Admit card','Board registration confirmed for Amit. Download admit card: link']],
rules:[['CBSE','Internal assessment and board exam split','Weightage configuration'],['NEP 2020','Holistic 360-degree progress card','HPC generation'],['Court rulings','Report cards cannot be withheld for fees','Always released'],['CBSE LOC','List of candidates via Pariksha Sangam','Board registration export']]},

{id:'communication',name:'Communication',icon:'chat',scene:'home',demo:'flow',
tag:'WhatsApp first, SMS fallback and in-app notices, with read receipts.',
intro:'Every message reaches every parent, in their language, on the channel they actually read. Teachers keep quiet hours, and emergencies reach everyone in seconds.',
groups:[
 {t:'WhatsApp Business',i:['Official WhatsApp Business API','Bulk messages to a class, section, custom group or the whole school','Rich messages with images, PDFs, report cards and circulars','Delivery and read receipt tracking','Two-way replies routed to the right teacher','Auto-messages triggered by events across every module']},
 {t:'SMS and in-app',i:['DLT-registered SMS as a fallback','Transactional SMS any time, promotional only in allowed hours','Push notifications with categories and quiet hours','Parents choose what to receive']},
 {t:'Circulars and notice board',i:['Rich-text circulars with attachments','Target by school, class, section, staff or parents','Acknowledgement tracking with a "read and understood" button','Circular archive and calendar integration']},
 {t:'Parent-teacher communication',i:['In-app chat with message history','Class group announcements','Chat hours so teachers are not messaged at night','Complaints and feedback with resolution tracking','PTM slot booking, reminders, notes and virtual PTM']},
 {t:'Edge cases handled',i:['Divorced parents: both get notifications','Grandparents and guardians as extra contacts','Each parent in their preferred language','Sensitive topics sent only in the app, never on WhatsApp','SMS and voice calls for parents without smartphones','Emergency broadcast on every channel at once']}],
flow:[['Something happens','A mark, a fee, a bus stop, a circular.'],['EduAI picks the channel','WhatsApp first, then SMS or a voice call.'],['In the parent\'s language','Hindi, English or regional.'],['Read receipts tracked','See who hasn\'t read an important notice.'],['Replies go to the right person','The class teacher, never a shared inbox.']],
wa:[['Circular','School will remain closed on 26 Jan for Republic Day.'],['Emergency','School closed tomorrow due to heavy rain. Stay safe.'],['PTM booked','PTM with Mrs Sharma confirmed for Sat 10:20 AM.'],['Homework','Maths worksheet 4 posted. Due Thursday.']],
rules:[['TRAI DLT','All SMS senders must register','DLT templates built in'],['DPDP Act','Consent for communication','Preference centre'],['Child safety','Sensitive matters stay private','In-app only for sensitive topics']]},

{id:'timetable',name:'Timetable',icon:'grid',scene:'classroom',demo:'timetable',
tag:'Constraint-based timetable generation in minutes, not weeks.',
intro:'Tell EduAI your periods, teachers and rules. It builds a clash-free timetable that follows CBSE guidelines, and finds a substitute the moment a teacher is absent.',
groups:[
 {t:'Timetable creation',i:['Periods per day, duration, breaks and assembly','Subject-teacher mapping per class and section','Auto-generated timetable that respects every constraint','Manual drag-and-drop adjustments','Multi-shift, exam-time and half-day timetables']},
 {t:'Constraints it respects',i:['No teacher or room clashes','Maximum periods per day and week for each teacher','No more than two maths periods in a row','Lab double periods and one-class-at-a-time labs','PT and outdoor slots, assembly, prayer and SUPW','Combined classes in small schools']},
 {t:'Substitutions',i:['System suggests substitutes when a teacher is absent','Ranks by free period, subject expertise and fairness','Notifies the substitute by push and WhatsApp','Tracks how often each teacher substitutes']},
 {t:'Reports',i:['Teacher workload reports','Room and lab utilisation','Free period reports','Printable timetables for every class and teacher']}],
flow:[['Add periods and rules','Once a year.'],['Generate','A clash-free timetable in minutes.'],['Adjust by hand','Drag and drop if you want.'],['Publish','Teachers, students and parents see it in the app.'],['Absences handled','Substitutes suggested and notified automatically.']],
wa:[['Substitution','You have been assigned substitution for Class 8-A, Period 3 (Mathematics).'],['Timetable change','Class 6-B timetable updated from Monday. View: link']],
rules:[['CBSE guidelines','5 to 6 teaching periods per teacher per day','Workload limits'],['CBSE','SUPW, library and PT periods','Mandatory period types']]},

{id:'hr',name:'HR and payroll',icon:'brief',scene:'office',demo:'flow',
tag:'Staff records, Indian payroll and teacher compliance in one place.',
intro:'Hire, verify, pay and grow your staff with payroll that knows PF, ESI, professional tax and TDS, and compliance that knows CBSE.',
groups:[
 {t:'Staff profiles',i:['Personal, qualification and experience records','B.Ed, CTET/STET certifications','Teaching and non-teaching departments','Police verification and reference checks','POSH Internal Complaints Committee tracking']},
 {t:'Payroll',i:['Indian salary structure: basic, DA, HRA, TA and allowances','PF, ESI, professional tax and TDS deductions','Batch monthly salary processing','Payslips on WhatsApp and bank file generation','Loans and advances, bonus, increments and arrears','Gratuity calculation and Form 16']},
 {t:'Leave',i:['CL, SL, EL, maternity (26 weeks), paternity, comp-off and sabbatical','Approval workflow','Leave calendar for planning substitutions','Leave encashment']},
 {t:'Performance',i:['Annual appraisal forms','Self-appraisal and supervisor review','KRA and KPI tracking','Training records and probation reviews']}],
flow:[['Staff onboarded','Documents, verification and qualifications checked.'],['Attendance flows in','Biometric data feeds leave and payroll.'],['Salary processed','PF, ESI, PT and TDS calculated.'],['Payslips sent','On WhatsApp, with bank transfer file ready.'],['Compliance watched','B.Ed, police verification and training expiries flagged.']],
wa:[['Salary processed','Salary for December has been credited. Amount: Rs 42,300. Payslip: link'],['Leave approved','Your leave from 14 to 16 Jan has been approved.'],['Training reminder','Reminder: first aid training on Saturday at 10 AM.']],
rules:[['CBSE affiliation','B.Ed mandatory for teachers','Qualification alerts'],['RTE','Student-teacher ratio 1:30 primary, 1:35 upper primary','Ratio calculator'],['POSH Act 2013','Internal Complaints Committee','ICC tracking'],['State law','Police verification','Verification status']]},

{id:'admissions',name:'Admissions',icon:'door',scene:'gate',demo:'pipeline',
tag:'Enquiry to enrolment as one tracked pipeline.',
intro:'Capture every enquiry, run a fair and transparent selection, and turn a selected child into an enrolled student with an app login, all without paper.',
groups:[
 {t:'Enquiry management',i:['Walk-in, phone, website and referral enquiries','Source tracking to see what marketing works','Follow-up scheduling and conversion analytics']},
 {t:'Online admission portal',i:['Admission form on your school website','Custom form fields per class','Document upload and online application fee','Application status parents can check anytime']},
 {t:'Criteria and selection',i:['RTE 25% lottery with income verification','Sibling, alumni, staff and single-child priority','Neighbourhood distance from Google Maps','Age eligibility by state cut-off','Entrance tests, interactions and merit lists','Waitlist with automatic seat offers']},
 {t:'RTE and Class 11',i:['Randomised, auditable RTE lottery','Government reimbursement tracking','Class 11 stream selection with seat limits and cut-offs']},
 {t:'Cancellation',i:['Cancellation and refund rules','Caution money always refundable','Seat released to the waitlist automatically']}],
flow:[['Enquiry','Website, walk-in or call, tracked by source.'],['Application','Form, documents and fee online.'],['Screening','Age, seats, priority and RTE checked automatically.'],['Selection','Test, interaction, merit list or lottery.'],['Enrolled','Student profile, parent accounts, class and app login.']],
wa:[['Enquiry received','Thank you for your interest in Greenfield School. Admissions are open. Apply: link'],['Application submitted','Application received for Riya, Class 1. App No 2027-0418.'],['Test scheduled','Admission test on 12 Feb, 10 AM. Location: Google Maps link'],['Selected','Congratulations! Riya is selected for Class 1. Pay fee by 15 Feb.'],['Waitlisted','Riya is on the waitlist at position 4. We will notify you when a seat opens.'],['Enrolled','Riya is enrolled in Class 1-A. Download the EduAI app. School code: GFS-DEL-01']],
rules:[['RTE Act','25% seats for EWS/DG, lottery-based','Randomised lottery'],['State rules','Age cut-off for Class 1','Age eligibility check'],['CBSE','Class strength limits','Seat availability']]},

{id:'transport',name:'Transport',icon:'bus',scene:'bus',demo:'bus',
tag:'Routes, drivers, live GPS and safety alerts parents can trust.',
intro:'Every bus tracked live, every child counted on and off, and every parent told when to step outside. Safety rules from the Supreme Court to your state built in.',
groups:[
 {t:'Routes and vehicles',i:['Routes with stops, GPS coordinates, timings and sequence','Vehicles with capacity, model and permit details','Document expiry alerts: RC, insurance, PUC, fitness, permit, fire extinguisher','Driver and attendant assignment with licence and police verification','Route optimisation suggestions']},
 {t:'Student routes',i:['Assign students to routes and stops','Distance-based transport fees','Stop change requests from parents','Mid-year transport changes']},
 {t:'Live tracking',i:['GPS device integration','Live bus location on the parent app','ETA for every stop','Speed and route deviation alerts','Driver app with trip start and SOS']},
 {t:'Edge cases',i:['Missed bus: driver alert, parent notified','Breakdown: backup bus and new ETA','Driver no-show: substitute assigned','Weather emergency instructions','Child forgotten on bus: attendance check at depot']}],
flow:[['Trip starts','Driver taps start; parents get ETA.'],['Stop by stop','Parents alerted 5 minutes before.'],['Children counted','RFID or attendant check-in.'],['Arrived safely','Parents told the moment the bus reaches school.'],['Drop-off confirmed','Evening drop at every stop, with alerts for anything unusual.']],
wa:[['Bus started','School bus has started from the depot. ETA at your stop: 7:42 AM.'],['Approaching','Bus is 5 minutes from your stop. Please be ready.'],['Arrived at school','Amit has arrived at school safely.'],['Dropped','Amit has been dropped at Sector 21 stop.'],['Speed alert','Bus exceeded the speed limit on Ring Road. Admin has been notified.'],['Breakdown','Bus breakdown reported. Backup bus arranged. Updated ETA: 3:40 PM.']],
rules:[['Supreme Court guidelines','Yellow colour, speed limit, safety equipment','Compliance checklist'],['State transport rules','GPS mandatory in many states','GPS tracking'],['Motor Vehicles Act','Driver licence for school buses','Licence verification'],['State law','Attendant mandatory for primary','Attendant assignment'],['CBSE','CCTV in buses recommended','CCTV status']]},

{id:'library',name:'Library',icon:'book',scene:'library',demo:'library',
tag:'Catalogue, issue and return, and reading programmes that build readers.',
intro:'A library that runs itself, from barcode issue to fines, and reading programmes that turn borrowers into readers.',
groups:[
 {t:'Catalogue',i:['Book master with title, author, ISBN, publisher, category and shelf','Barcode and QR printing','Multiple copies with condition tracking','E-books, NCERT e-books and digital subscriptions','Magazines and newspapers']},
 {t:'Issue and return',i:['Scan to issue and return with a phone camera','Issue limits per student and staff','Fine calculation with configurable rates','Reservations with notification','Online renewal from the app','Damaged and lost book handling']},
 {t:'Reading programmes',i:['Reading level tracking per student','Book recommendations by class and interests','Reading challenges and National Book Week','Book reviews by students','Reading log for parents']},
 {t:'Compliance and reports',i:['CBSE minimum books per student','Stock verification with audit trail','Most and least popular books','Overdue list and fine reports']}],
flow:[['Book catalogued','Barcode printed and shelved.'],['Scan to issue','Phone camera or scanner.'],['Due-date reminders','Before the fine starts.'],['Return and fine','Calculated automatically.'],['Reading progress','Reading level and log shared with parents.']],
wa:[['Book due','The Jungle Book is due back on Friday.'],['Reserved book ready','Your reserved book Wings of Fire is ready to collect.']],
rules:[['CBSE','Minimum 1 book per student plus reference section','Collection reports'],['CBSE','Library period in timetable','Timetable link']]},

{id:'inventory',name:'Inventory and assets',icon:'box',scene:'lab',demo:'flow',
tag:'Stock, labs and assets with full audit trails.',
intro:'Know what you own, where it is and when it needs attention: from science lab chemicals to smart classroom projectors.',
groups:[
 {t:'Inventory',i:['Items: furniture, lab equipment, sports, stationery, IT, electrical','Stock in and out with issue tracking','Minimum stock alerts','Vendor master and purchase workflow: indent, quotation, PO, delivery, invoice, payment','Stock audit and discrepancy reports']},
 {t:'Assets',i:['Asset register with QR tags and location','Furniture, IT, lab, sports, vehicles, music and art supplies','Depreciation tracking','Maintenance schedule and AMC tracking','Asset audit and transfer between rooms','Disposal workflow']},
 {t:'Lab safety',i:['Chemical inventory with hazard labels and MSDS','Expiry tracking for chemicals','Breakage register','Lab usage log']}],
flow:[['Item tagged','QR label on every asset.'],['Issued and tracked','Who has it, where it is.'],['Low stock alert','Before the lab runs out.'],['Purchase approved','Indent to payment, fully audited.'],['Annual audit','Scan QR codes to verify.']],
wa:[['Low stock','Science lab stock is low: 4 items need reordering.'],['AMC due','AMC for smart boards expires on 30 Jan.']],
rules:[['Lab safety norms','MSDS and hazard labels','Chemical register'],['Audit','Annual physical verification','QR-based audit']]},

{id:'hostel',name:'Hostel',icon:'bed',scene:'hostel',demo:'flow',
tag:'Rooms, meals, outings and student wellbeing.',
intro:'A safer, calmer hostel: rooms, roll calls, outings and visitors tracked, meals planned, and parents kept close with a weekly update.',
groups:[
 {t:'Rooms',i:['Building, floor, room and bed hierarchy','Single, double and dormitory rooms','Allocation by class, gender and preference','Vacancy tracking and room transfers']},
 {t:'Daily operations',i:['Morning and night roll call','Weekly mess menu with dietary needs: vegetarian, Jain, egg','Mess attendance and wastage tracking','Visitor management with parent approval','Outing permission: request, parent approval, warden approval, sign-out and sign-in','Sick bay records and medicine logs','Study hours and internet usage control']},
 {t:'Wellbeing',i:['Homesickness indicators for first-year students','Bullying reports, confidential to the warden','Counsellor visit scheduling','Weekly parent communication']},
 {t:'Fees and safety',i:['Hostel fee separate from tuition','Laundry and damage charges','Fire safety and CCTV coverage','Female staff for girls\' hostels','Emergency contacts on every floor']}],
flow:[['Room allocated','By class, gender and preference.'],['Roll call','Morning and night, logged.'],['Outing requested','Parent approves on the app.'],['Signed out and in','Parents told at both moments.'],['Weekly update','Attendance, meals, health and study hours.']],
wa:[['Outing approved','Amit\'s outing on Sat is approved. Expected return: 6 PM.'],['Checked out','Amit has left the campus at 10:05 AM.'],['Checked in','Amit has returned to the hostel at 5:40 PM.'],['Visitor','Visitor Rakesh Kumar (Uncle) has arrived to meet Amit.'],['Sick bay','Amit visited the sick bay. Complaint: headache. Action: rest.'],['Weekly update','Weekly update: attendance 100%, meals 21/21, study hours 14.']],
rules:[['State norms','Female warden for girls\' hostel','Staff assignment'],['Fire safety','Extinguishers, exits and drills','Safety register']]},

{id:'canteen',name:'Canteen and wallet',icon:'cup',scene:'canteen',demo:'wallet',
tag:'Cashless canteen with parent controls and allergy safety.',
intro:'No cash in school bags. Children tap a card or scan a QR, parents set limits and block foods, and anything a child is allergic to is stopped at the counter.',
groups:[
 {t:'Student wallet',i:['RBI-compliant closed wallet, usable only in school','Parents load money via UPI or card','Daily and per-transaction limits','Category blocks: no fried food, no sugary drinks','Time restrictions: canteen only during breaks','Instant freeze from the app','Low balance alerts and auto top-up']},
 {t:'Canteen POS',i:['Tablet or phone POS','Pay by QR, RFID card or biometric','Menu by day with prices and categories','Combo meals and pre-orders to reduce waste']},
 {t:'Food safety',i:['Allergy profile from student records','Auto-block at checkout for allergens','Colour-coded alerts at the counter','FSSAI-compliant junk food restrictions','Healthy food tags on the menu']},
 {t:'Parents and admin',i:['Real-time purchase notification','Daily and weekly spend summary','Unhealthy food alerts','Sales, waste and vendor reports','School stationery store on the same wallet','PM POSHAN mid-day meal tracking for government schools']}],
flow:[['Parent loads wallet','UPI or card, in seconds.'],['Limits set','Daily cap, blocked foods, break times.'],['Child taps','Card, QR or fingerprint.'],['Allergy check','Blocked before payment if unsafe.'],['Parent notified','What, when and how much.']],
wa:[['Purchase','Amit bought Samosa + Juice for Rs 45 at 11:30 AM.'],['Daily summary','Today\'s spend: Rs 85. Balance: Rs 415.'],['Low balance','Wallet balance is Rs 50. Top up: link'],['Allergy alert','Amit tried to buy a peanut bar. Blocked due to nut allergy.']],
rules:[['RBI','Closed wallet (PPI) rules','School-only wallet'],['FSSAI 2020','No junk food near schools','Auto-flag items'],['FSSAI','Nutritional info displayed','Menu nutrition']]},

{id:'reports',name:'Reports and analytics',icon:'chart',scene:'office',demo:'flow',
tag:'A principal\'s dashboard and every compliance report on demand.',
intro:'Everything you need to run the school, on one screen: today\'s attendance, fees, enquiries and alerts. Every government and board report, generated in one click.',
groups:[
 {t:'School dashboard',i:['Total students, staff and sections at a glance','Today\'s attendance: present, absent, late','Fee collection today, this month and this year','Upcoming exams and events','Pending approvals: leave, concessions, TCs, admissions','Quick actions: mark attendance, send circular, collect fee']},
 {t:'Custom reports',i:['Drag-and-drop report builder','Filter by class, section, date range, category, fee status','Group and sort by any field','Scheduled reports by email or WhatsApp','Excel, PDF and CSV export','Saved report templates']},
 {t:'Compliance reports',i:['UDISE+ data in the required format','RTE compliance: 25% seats, reimbursement claims','Board affiliation: infrastructure, staff, student details','POCSO committee and training records','Fire safety and fee disclosure','Mandatory website disclosure check']},
 {t:'Predictive insights',i:['Dropout risk from attendance, fees and marks','Performance prediction for board exams','Fee collection forecasts','Enrolment trend forecasts']}],
flow:[['Data captured','Every module feeds one database.'],['Dashboard updates live','Nothing to compile.'],['Ask any question','Build a report in a few clicks.'],['Compliance in one click','UDISE+, RTE and CBSE formats.'],['Delivered on schedule','Daily summary on WhatsApp.']],
wa:[['Daily summary','Today: 94% attendance, Rs 2.4 lakh collected, 6 new enquiries.']],
rules:[['RTE','Annual compliance return','RTE report'],['UDISE+','Annual data by September','UDISE+ export'],['CBSE','Mandatory website disclosure','Auto-check']]},

{id:'parentapp',name:'Parent and student app',icon:'phone',scene:'home',demo:'app',
tag:'Everything a parent needs, in one app for all their children.',
intro:'One app on the parent\'s phone shows today at school for every child: attendance, homework, fees, the bus, the canteen, results and messages from teachers.',
groups:[
 {t:'Parent app',i:['Home: child photo, attendance, next class, today\'s homework','Attendance calendar and monthly summary','Fees: pay online, history, receipts, upcoming dues','Exams, results and report card PDFs','Homework with pending and submitted status','Canteen wallet, spending history and limits','Live bus tracking with ETA','Calendar, circulars, chat and leave','Switch between children, even in different schools']},
 {t:'Student portal (Class 6+)',i:['Timetable and homework submission','Exams and results','Library: borrowed books and requests','Canteen balance','Self-service profile']},
 {t:'Design principles',i:['Under 30 MB, fast on low-end phones','Works offline and syncs when back online','Usable on 2G networks','Hindi and English toggle, more languages coming','Screen reader support and large text','Dark mode and battery friendly','Grouped notifications with quiet hours']}],
flow:[['Parent downloads app','Play Store or App Store.'],['Enters school code','Login with OTP, no passwords.'],['All children appear','Siblings linked automatically.'],['Daily life in one place','Attendance, homework, bus, fees.'],['Acts in a tap','Pay fees, apply leave, chat with the teacher.']],
wa:[['Welcome','Your child is registered at Greenfield School. Download EduAI app, enter code GFS-DEL-01, login with OTP.']],
rules:[['DPDP Act','Parental consent for children\'s data','Consent on first login'],['Accessibility','Screen reader and large text','Built in']]},

{id:'website',name:'School website',icon:'globe',scene:'web',demo:'flow',
tag:'A modern website for every school, with CBSE disclosures covered.',
intro:'A beautiful, mobile-friendly website for your school, updated from the ERP, with online admissions and every CBSE mandatory disclosure checked automatically.',
groups:[
 {t:'Website builder',i:['5 to 10 modern, mobile-friendly templates','Home, About, Admissions, Academics, Faculty, Gallery, Contact, Fee Structure, Disclosures','Photo and video gallery with albums','News, events, principal\'s message and achievements','Virtual tour and testimonials from your own community','Blog and updates']},
 {t:'CBSE mandatory disclosures',i:['Affiliation number and trust details','NOC, recognition, building, fire and water safety certificates','Land details and ownership','Fee structure where states require it','Last 3 years\' board results','Faculty details and School Management Committee','Academic calendar and infrastructure','Automatic alert if anything mandatory is missing']},
 {t:'Technical',i:['Custom domain like yourschool.edu.in','Free SSL certificate','Fast loading with image optimisation','SEO, sitemap and Google Business integration','Contact form with auto-response','Google Maps directions']}],
flow:[['Pick a template','Your colours, logo and photos.'],['Content flows from ERP','Results, faculty, calendar.'],['Admissions go live','Online form linked to the admissions pipeline.'],['Disclosures checked','Alert if anything mandatory is missing.'],['Your domain','yourschool.edu.in with SSL.']],
wa:[['Website updated','Your school website has been updated with the new gallery.']],
rules:[['CBSE bye-laws','Mandatory public disclosure','Disclosure checker']]},

{id:'multischool',name:'Multi-school and access',icon:'layers',scene:'city',demo:'flow',
tag:'Role-based access for 13 roles, chains and a full audit trail.',
intro:'From a single school to a national chain: one login for the group, the right access for every role, and a record of every action.',
groups:[
 {t:'School chains',i:['Single login for the school group','Branch-wise dashboards and a consolidated group view','Consolidated reports across all branches','Central fee structure with branch overrides','Staff and student transfers between branches','Common vendor management and branch benchmarks']},
 {t:'Role-based access',i:['13 built-in roles: Principal, Vice Principal, Accountant, Teacher, Class Teacher, HoD, Librarian, Transport Manager, Hostel Warden, Parent, Student and more','Custom roles with module and action-level permissions','Teachers see only their own classes','Parents see only their own children']},
 {t:'Audit trail',i:['Every action logged: who, what, when, from which device','Login history with device fingerprint','Before and after values for every change','Failed login and sensitive action alerts','Exportable audit reports, kept for at least 3 years']}],
flow:[['Group created','All branches under one account.'],['Roles assigned','Everyone sees only what they should.'],['Branches run day to day','Independent but connected.'],['Group sees everything','Consolidated dashboards.'],['Every action audited','Nothing changes silently.']],
wa:[['Security','New login detected for the admin account from a new device.']],
rules:[['DPDP Act','Least-privilege access to personal data','Role-based access'],['Audit','Records kept for 3+ years','Audit log retention']]}
];

D.ai = [
{id:'academic',name:'Academic intelligence',icon:'brain',phase:'Phase 1 · 2026',quote:'From marks to meaning',scene:'scan',demo:'scan',
what:'Scans handwritten answer sheets, reads every answer at the concept level and finds exactly where each child\'s understanding breaks, not just what they scored.',
does:['Scans handwritten answer sheets with AI OCR','Analyses each answer at concept level, not just total marks','Identifies error types: conceptual, procedural, computational, reading','Maps to curriculum skill graphs and skill dependency chains','Generates AI narrative report cards in plain language','Predicts future performance from skill dependencies','Recommends personalised practice with NCERT references','Tracks learning velocity across exams'],
features:['Per-question concept scoring with evidence','Bloom\'s taxonomy classification','Step-by-step solution analysis','Common misconception detection across the class','Teacher insights such as "14 of 38 students think a/b + c/d = (a+c)/(b+d)"','Parent-friendly narratives in Hindi and English','Skill radar, growth charts and risk alerts','Recommended study plan with time estimates'],
data:'Exam marks, student profile, attendance and past performance.'},
{id:'career',name:'Career and aptitude mapping',icon:'compass',phase:'Phase 2 · 2026',quote:'Every student has a genius zone',scene:'ai',demo:'radar',
what:'Tracks each child\'s natural aptitude across years of school data, maps how interests evolve, and matches them to real career paths in India.',
does:['Tracks natural aptitude patterns from years of academic data','Maps how interests evolve over the years','Matches aptitude, interest and performance to career paths','India-specific guidance: IIT, NEET, CA, law, design, sports and more'],
features:['8-dimension aptitude profile: numerical, spatial, verbal, logical, creative, interpersonal, kinesthetic, musical','Career match scores across many paths','Stream recommendation for Class 10 to 11','College and entrance exam mapping','Longitudinal tracking from Class 6 to 12','Anonymous peer comparison'],
data:'Five or more years of exam data, subject choices and co-curricular activities.'},
{id:'engagement',name:'Parent engagement score',icon:'users',phase:'Phase 2 · 2026',quote:'Engaged parents, successful students',scene:'home',demo:'engage',
what:'Scores each family\'s engagement with school from behaviour the ERP already sees, links it to student outcomes, and tells teachers which families need a call.',
does:['Scores parent engagement from 0 to 100 using ERP behaviour','Correlates engagement with student outcomes','Identifies disengaged parents early for intervention'],
features:['App usage frequency (35%)','PTM attendance (30%)','Message response rate (20%)','Fee payment punctuality (15%)','Class-level and school-level trends','Teacher outreach lists'],
data:'App logs, PTM records, message history and fee payment history.'},
{id:'health',name:'Physical health intelligence',icon:'heart',phase:'Phase 3 · 2026-27',quote:'Healthy body, healthy mind',scene:'play',demo:'health',
what:'Tracks the health indicators schools already collect, detects anomalies and links health to academic performance.',
does:['Tracks health indicators from school data','Detects anomalies early','Correlates health with academic performance'],
features:['BMI tracking','Fitness pattern analysis','Sports metrics','Sick-leave anomaly detection, such as "absent every Monday for 6 weeks"','Vaccination tracking','Health report cards'],
data:'Health check-ups, attendance, sports and PE data, sick leave.'},
{id:'social',name:'Social and behavioural skills',icon:'smile',phase:'Phase 3 · 2027',quote:'The skills marks don\'t measure',scene:'classroom',demo:'social',
what:'Tracks six dimensions of social and behavioural growth through quick, structured teacher observations and activity participation.',
does:['Tracks 6 dimensions: leadership, teamwork, communication, emotional regulation, creativity and discipline','Structured teacher observations','Activity participation records'],
features:['Weekly 2-minute teacher checklist','Activity scoring and peer feedback surveys','NEP 2020 holistic progress card alignment','Parent-friendly narratives'],
data:'Teacher observations, activity records and disciplinary records.'},
{id:'wellbeing',name:'Emotional wellbeing',icon:'shield',phase:'Phase 4 · 2027-28',quote:'Every child deserves to be seen',scene:'library',demo:'wellbeing',
what:'Detects early signs of emotional distress through behavioural signals, so a trained counsellor can reach a child sooner. Shown only to counsellors, never to students.',
does:['Detects early signs of emotional distress from behavioural signals','Counsellor-facing dashboard only','Never shown to students'],
features:['Mood indicators from attendance and performance changes','Bullying pattern detection','Social isolation signals','Wellbeing scores, kept confidential','Intervention tracking'],
data:'Attendance patterns, performance changes and teacher observations. Explicit consent, data minimisation and no diagnosis: signals worth investigating only, under the DPDP Act.'}
];

D.products = [
{id:'admin-portal',name:'Admin portal',icon:'chart',scene:'office',users:'Admin, accountant, principal, HoD, librarian, transport manager, hostel warden',platform:'Web, desktop-first',
intro:'The command centre for running a school. Every module, every report and every approval in one browser tab, with each staff member seeing exactly what their role needs.',
points:[['Principal\'s home screen','Attendance, fees, enquiries, alerts and approvals the moment you log in.'],['Role-based workspaces','The accountant sees fees, the librarian sees books, the principal sees everything.'],['Quick actions','Mark attendance, send a circular or collect a fee in two clicks.'],['Works offline','Attendance, marks entry and student lookup keep working without internet.'],['Bulk everything','Promote, message, apply fees or export hundreds of students at once.'],['Audit trail','Every change recorded with who, when and from where.']]},
{id:'eduai-app',name:'EduAI app',icon:'phone',scene:'home',users:'Parents, teachers, students, bus drivers',platform:'Android and iOS, one app',
intro:'One app that changes with the person who logs in. Parents follow their children\'s day, teachers run their classes, students see their work and drivers run their routes.',
points:[['For parents','Attendance, homework, fees, bus, canteen, results and chat with teachers.'],['For teachers','Attendance in seconds, marks entry, homework, class chat and leave.'],['For students','Timetable, homework submission, results and library (Class 6+).'],['For drivers','Trip start, stop check-in, SOS and route navigation.'],['Light and fast','Under 30 MB, works on 2G and offline.'],['Login with OTP','School code plus phone number. No passwords to forget.']]},
{id:'school-page',name:'School website',icon:'globe',scene:'web',users:'Prospective parents and the public',platform:'Web, your own domain',
intro:'Every school gets a modern public website with online admissions and every CBSE mandatory disclosure, kept up to date from the ERP.',
points:[['Beautiful templates','Mobile-friendly designs in your colours.'],['Online admissions','Applications flow straight into your admissions pipeline.'],['Disclosure checker','Alerts you if anything CBSE requires is missing.'],['Always current','Results, faculty and calendar update from the ERP.'],['Your domain','yourschool.edu.in with SSL.'],['Found on Google','SEO, sitemap and Google Business integration.']]},
{id:'chains',name:'School chains',icon:'layers',scene:'city',users:'Owners and management of school groups',platform:'Web and app',
intro:'Run many branches as one organisation: one login, consolidated dashboards, shared fee structures and branch-by-branch comparisons.',
points:[['One group login','Switch between branches instantly.'],['Consolidated view','Students, fees and attendance across the group.'],['Branch benchmarks','See which branch leads on results, fees and attendance.'],['Central control','Group fee structure with branch overrides.'],['Transfers','Move staff and students between branches with history intact.'],['Shared vendors','Common procurement across branches.']]},
{id:'integrations',name:'Integrations and APIs',icon:'plug',scene:'ai',users:'IT teams and partners',platform:'REST API and webhooks',
intro:'EduAI connects to the systems Indian schools already use, and offers open APIs for anything else.',
points:[['Accounting','Tally Prime sync and XML export.'],['Payments','Razorpay, PayU, Cashfree and Paytm.'],['Messaging','WhatsApp Business API and DLT-compliant SMS gateways.'],['Government','UDISE+, CBSE and CISCE portals, National Scholarship Portal, NDEAR.'],['Devices','Biometric (ZKTeco, Mantra), RFID and GPS trackers.'],['Developers','RESTful APIs and webhooks for every key event.']]}
];

D.roles = [
{id:'for-principals',name:'Principals and owners',icon:'school',scene:'office',
intro:'See the whole school on one screen, stay compliant without the paperwork, and make decisions on data instead of guesswork.',
wins:[['Live school dashboard','Attendance, fees, admissions and alerts every morning.'],['Compliance on autopilot','UDISE+, RTE, CBSE disclosures, state fee rules.'],['Collections that improve','Automated, legally safe reminders and online payment.'],['Know your teachers','Workload, substitutions and result comparisons.'],['Admissions you can measure','Every enquiry tracked from source to enrolment.'],['AI that spots problems early','Dropout risk, concept gaps and disengaged families.']],
mods:['reports','fees','admissions','hr','multischool','students']},
{id:'for-teachers',name:'Teachers',icon:'users',scene:'classroom',
intro:'Less paperwork, more teaching. Attendance in seconds, marks on your phone, and AI that tells you which concept your class is stuck on.',
wins:[['Attendance in 10 seconds','Everyone present by default; tap the absentees.'],['Marks on your phone','Enter, save and submit from the staff room.'],['Homework without chasing','Post, track submissions, remind automatically.'],['Report card remarks written for you','AI narratives you can edit.'],['Quiet hours','Parents can\'t message you at midnight.'],['Concept-level insight','See exactly which misconception to fix next.']],
mods:['attendance','exams','timetable','communication']},
{id:'for-parents',name:'Parents',icon:'heart',scene:'home',
intro:'Know your child\'s day without calling the school: attendance, homework, the bus, the canteen, fees and results, on WhatsApp and in one app.',
wins:[['Peace of mind','Know when your child reaches school and when the bus is near.'],['Pay fees in a tap','UPI or card, receipt on WhatsApp.'],['Never miss homework','Today\'s work, due dates and teacher notes.'],['Results that explain themselves','Plain-language remarks in Hindi or English.'],['Healthy choices','Canteen limits, blocked foods and allergy safety.'],['All your children','Switch between siblings in one app.']],
mods:['parentapp','transport','fees','canteen']},
{id:'for-students',name:'Students',icon:'star',scene:'library',
intro:'Your timetable, homework, results and books in your pocket, and a learning plan made just for you.',
wins:[['Your day, sorted','Timetable and homework in one place.'],['Submit from your phone','Photo of your notebook is enough.'],['Know what to practise','AI shows the concept to revise, with NCERT references.'],['Find your strengths','Career and aptitude mapping as you grow.'],['Library in your pocket','See your books, request new ones.'],['Cashless canteen','Tap your card, no cash to lose.']],
mods:['parentapp','exams','library','canteen']}
];

D.day = [
{t:'7:00 AM',scene:'bus',mod:'transport',who:'Transport',msg:'Bus has started. ETA at your stop: 7:42 AM.',d:'The driver taps start. Every parent on the route gets the ETA.'},
{t:'7:45 AM',scene:'gate',mod:'attendance',who:'Attendance',msg:'Amit has arrived at school safely.',d:'RFID tap at the gate. Parents know their child is inside.'},
{t:'8:10 AM',scene:'classroom',mod:'attendance',who:'Attendance',msg:'Amit is marked present.',d:'The class teacher marks attendance in 10 seconds. Absentees\' parents are told by 9:30.'},
{t:'10:30 AM',scene:'exam',mod:'exams',who:'Exams',msg:'Unit test 2 marks are published.',d:'Marks entered on a phone, verified by the HoD, shared with parents.'},
{t:'11:30 AM',scene:'canteen',mod:'canteen',who:'Wallet',msg:'Amit bought Samosa + Juice, Rs 45.',d:'A cashless tap at the canteen. Allergens blocked automatically.'},
{t:'1:00 PM',scene:'lab',mod:'inventory',who:'Inventory',msg:'4 lab items are low on stock.',d:'Science practical. Stock alerts go to the lab in-charge.'},
{t:'2:30 PM',scene:'library',mod:'library',who:'Library',msg:'Wings of Fire issued, due back 20 Jan.',d:'A scan to issue. Reading levels grow over the year.'},
{t:'3:15 PM',scene:'play',mod:'reports',who:'Health',msg:'Fitness test: 600 m run in 3:10.',d:'Sports period. Fitness data feeds the health dashboard.'},
{t:'3:40 PM',scene:'bus',mod:'transport',who:'Transport',msg:'Amit has been dropped at your stop.',d:'Drop-off confirmed at every stop.'},
{t:'6:30 PM',scene:'home',mod:'parentapp',who:'Homework',msg:'Maths worksheet 4, due Thursday.',d:'At home, parents see homework, results and tomorrow\'s plan.'}
];

D.stages = [
{r:[1,2],name:'Foundational (Class 1 to 2)',how:'Learning through play, activity and stories.',assess:['No formal exams','Descriptive indicators: Excellent, Very Good, Good, Needs Improvement','Activity-based assessment, portfolios and observation','No marks, no ranking'],ai:'Teachers record observations in 2 minutes a week; EduAI turns them into a warm, plain-language progress note for parents.'},
{r:[3,5],name:'Preparatory (Class 3 to 5)',how:'Reading, writing, numbers and curiosity grow together.',assess:['No formal board-style exams','Portfolios and descriptive feedback','Skill-level tracking in reading and maths','Holistic progress card under NEP 2020'],ai:'Skill tracking shows which foundational skills are secure and which need another week.'},
{r:[6,8],name:'Middle (Class 6 to 8)',how:'Subjects deepen; the student portal opens.',assess:['Periodic tests (3 per year)','Notebook submission evaluation','Subject enrichment activities','Half-yearly and annual exams','No board exam'],ai:'Concept-level analysis of answer sheets finds misconceptions early, before they compound.'},
{r:[9,10],name:'Secondary (Class 9 to 10)',how:'Preparing for the first board exam.',assess:['CBSE internal assessment: 20 marks per subject','Periodic tests, notebooks and subject enrichment','Board exam: 80 marks (Class 10)','Practicals for Science and Computer Science','75% attendance for board eligibility'],ai:'Board-readiness predictions and the Class 10 stream recommendation from aptitude mapping.'},
{r:[11,12],name:'Senior secondary (Class 11 to 12)',how:'Stream choices, depth and careers.',assess:['Theory and practical split by subject (for example Physics 70+30)','Project work and practical files','Board exam (Class 12)','Internal assessment as per CBSE norms'],ai:'Career and aptitude mapping matches strengths to paths: IIT, NEET, CA, law, design, sports.'}
];

D.faq = [
['How much does EduAI cost?','Plans are tailored to each school\'s size, branches and the services it chooses. Share a few details on the demo page and our admin team will walk you through the options personally.'],
['How long does it take to go live?','Under an hour for the core setup. We add your school, your admin finishes a guided wizard, uploads student and staff lists from Excel templates, and parents get their login on WhatsApp.'],
['Do we need to install anything?','No. The admin portal runs in any browser, and the EduAI app is on the Play Store and App Store.'],
['Which boards do you support?','CBSE, ICSE, IB, IGCSE and 30 state boards, each with its own class naming, grading and report card format.'],
['Can we move our existing data?','Yes. Student, staff and fee data come in through Excel templates during setup. Past records can follow.'],
['Is our data safe?','Data is hosted only in India, encrypted with AES-256 at rest and TLS 1.3 in transit, with role-based access, a full audit trail and DPDP Act compliance. Student data is never sold.'],
['Does it work without internet?','Attendance, marks entry and student lookup work offline and sync when you\'re back online. Critical alerts fall back to SMS.'],
['Which languages are supported?','English and Hindi first, then Tamil, Telugu, Kannada, Malayalam, Marathi, Bengali, Gujarati and more. Report cards and parent messages go out in each parent\'s preferred language.'],
['Can we start with the ERP and add AI later?','Yes. AI services switch on per school whenever you\'re ready, and they get sharper the longer your data has been on EduAI.'],
['Do you support school chains?','Yes: one group login, consolidated dashboards, central fee structures with branch overrides, and transfers between branches.']
];

D.wa = {
'Admissions':[['Enquiry received','Welcome + admission info link'],['Application submitted','Confirmation + document checklist'],['Documents pending','Reminder with upload link'],['Test scheduled','Date, time, venue, syllabus'],['Test reminder','Reminder + Google Maps link'],['Selected','Congratulations + payment link + deadline'],['Waitlisted','Position + expected update date'],['Enrolled','Welcome + app download + school code + OTP']],
'Daily':[['Student absent','Absence notification by 9:30 AM'],['Weekly attendance','Percentage + trend'],['Below 80%','Warning'],['Below 75%','Critical alert for board exam eligibility'],['Leave decision','Approved or rejected with reason'],['Bus started','ETA at your stop'],['Bus approaching','5 minutes away'],['Arrived at school','Arrived safely'],['Dropped','Dropped at your stop'],['Bus breakdown','Backup arranged + new ETA']],
'Fees':[['7 days before','Amount + due date + pay link'],['Due today','Pay now link'],['Overdue','Escalating reminders on day 7, 15, 30'],['Payment received','Receipt PDF + balance'],['Cheque bounced','Alternate payment request'],['New fee structure','View link'],['Concession decision','Status + details'],['Salary processed','Amount + payslip (staff)']],
'Academic':[['Exam schedule','View link'],['Exam tomorrow','Subject, time, venue, what to bring'],['Results declared','View link'],['Report card ready','PDF download link'],['Compartment','Subject + exam date'],['Board registration','Subjects + admit card link'],['Homework','Subject + details + due date']],
'Canteen and hostel':[['Purchase','Item + amount + time'],['Daily spend','Total + breakdown'],['Low balance','Top-up link'],['Allergy alert','Blocked purchase notification'],['Outing approved','Date, time, expected return'],['Checked out / in','Timestamp'],['Visitor','Visitor details'],['Sick bay','Complaint + action taken'],['Weekly hostel update','Attendance, meals, study hours']]
};
