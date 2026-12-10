export type Status = "New" | "Assigned" | "In progress" | "Resolved"
export type Channel = "WhatsApp" | "Phone" | "Walk-in" | "Web"
export type Case = { id: string; name: string; issue: string; category: string; ward: string; officer: string; status: Status; days: number; channel: Channel }
export type Page = "Dashboard" | "Projects" | "Cases" | "Constituents" | "Communities" | "Reports" | "Settings"

export const steps: Status[] = ["New", "Assigned", "In progress", "Resolved"]
export const officers = ["Kojo Appiah", "Efua Quansah", "Ama Serwaa"]
// Real towns in Abura Asebu Kwamankese (AAK). Named in the MP's own project announcements.
export const wards = ["Abura Dunkwa", "Abakrampa", "Moree", "Asebu", "Nyamedom"]
export const categories = ["Roads", "Water", "Health", "Education", "Sanitation", "Welfare", "Jobs & market", "Other"]
export const trend = [18, 24, 21, 30, 27, 35, 32, 41, 38, 44, 40, 47]

// SAMPLE DATA: residents and requests below are invented to show how the system would look in use.
export const seed: Case[] = [
  { id: "C-1042", name: "Akosua Mensah", issue: "Feeder road washed out after the rains", category: "Roads", ward: "Moree", officer: "Kojo Appiah", status: "In progress", days: 4, channel: "WhatsApp" },
  { id: "C-1041", name: "Kwame Boateng", issue: "No borehole; families fetch water from the stream", category: "Water", ward: "Nyamedom", officer: "Efua Quansah", status: "Assigned", days: 2, channel: "Phone" },
  { id: "C-1040", name: "Abena Owusu", issue: "NHIS card renewal stuck for 3 months", category: "Welfare", ward: "Abakrampa", officer: "—", status: "New", days: 1, channel: "Walk-in" },
  { id: "C-1039", name: "Yaw Darko", issue: "Maternity ward short of beds", category: "Health", ward: "Abakrampa", officer: "Ama Serwaa", status: "In progress", days: 9, channel: "Web" },
  { id: "C-1038", name: "Efua Annan", issue: "Refuse not collected at the lorry park", category: "Sanitation", ward: "Abura Dunkwa", officer: "Kojo Appiah", status: "Resolved", days: 6, channel: "WhatsApp" },
  { id: "C-1037", name: "Nana Yaa Sarpong", issue: "Deep potholes on the Asebu road", category: "Roads", ward: "Asebu", officer: "Efua Quansah", status: "Assigned", days: 12, channel: "Phone" },
  { id: "C-1036", name: "Kofi Essel", issue: "Class 3 pupils still studying under a tree", category: "Education", ward: "Moree", officer: "Ama Serwaa", status: "Resolved", days: 15, channel: "Web" },
  { id: "C-1035", name: "Akosua Mensah", issue: "Blocked drain beside the market", category: "Sanitation", ward: "Abura Dunkwa", officer: "Kojo Appiah", status: "Resolved", days: 20, channel: "WhatsApp" },
  { id: "C-1034", name: "Kweku Ansah", issue: "Youth group wants a stall at the new market", category: "Jobs & market", ward: "Abura Dunkwa", officer: "Efua Quansah", status: "In progress", days: 8, channel: "Walk-in" },
]

export type ProjectStatus = "Delivered" | "Under construction" | "Announced"
export type Project = { title: string; where: string; detail: string; status: ProjectStatus; when: string; source?: string; sourceName?: string }

// Every entry here comes from public news reports of Hon. Kwakye Ofosu's work in the constituency.
export const projects: Project[] = [
  { title: "Abura Dunkwa road", where: "Abura Dunkwa", detail: "Sod cut for a major road. He pledged all major feeder roads would be reconstructed within his four-year term.", status: "Under construction", when: "Dec 2025", source: "https://www.classfmonline.com/news/politics/Felix-Kwakye-Ofosu-assures-Abura-Asebu-Kwamankese-of-accelerated-development-69072", sourceName: "Class FM" },
  { title: "Classroom blocks", where: "Obenkrom, Kwesi Amaa, Korado (Moree)", detail: "A 3-unit and a 2-unit block, a 2-unit block with office, and phase two of a 12-unit block. Due within six months of sod-cutting.", status: "Under construction", when: "Nov 2026", source: "https://gna.org.gh/2026/11/felix-kwakye-ofosu-cuts-sod-for-construction-of-new-classrooms-in-aak/", sourceName: "GNA" },
  { title: "CHPS compounds", where: "New Ebu, Katakyiase", detail: "Two new Community Health compounds with staff accommodation and a mechanised borehole each.", status: "Under construction", when: "Nov 2026", source: "https://gna.org.gh/2026/11/felix-kwakye-ofosu-cuts-sod-for-construction-of-new-classrooms-in-aak/", sourceName: "GNA" },
  { title: "Asebu to Brimsu road", where: "Asebu", detail: "Sod cut for a 12.1 km road.", status: "Under construction", when: "Mar 2026" },
  { title: "School blocks inaugurated", where: "Srodofo Abaasa, Okyiriku, Emprio", detail: "A kindergarten block, a six-unit basic school block and a three-unit JHS block.", status: "Delivered", when: "Mar 2026", source: "https://www.classfmonline.com/news/politics/Felix-Kwakye-Ofosu-inaugurates-school-blocks-and-CHPS-compounds-in-Abura-Asebu-Kwamankese-71868", sourceName: "Class FM" },
  { title: "CHPS compounds inaugurated", where: "Nyamedom, Abakah", detail: "Two CHPS compounds opened, with medical equipment donated.", status: "Delivered", when: "Mar 2026", source: "https://www.classfmonline.com/news/politics/Felix-Kwakye-Ofosu-inaugurates-school-blocks-and-CHPS-compounds-in-Abura-Asebu-Kwamankese-71868", sourceName: "Class FM" },
  { title: "10,000 desks and chairs", where: "5 senior high schools", detail: "5,000 tables and 5,000 chairs for Aggrey Memorial, Moree SHS, Asuantsi Technical, Abakrampa SHS and Aburaman SHS.", status: "Delivered", when: "Feb 2026", source: "https://www.myjoyonline.com/ofosu-kwakye-donates-10000-desks-and-chairs-to-five-shs-in-his-constituency/", sourceName: "MyJoyOnline" },
  { title: "Abakrampa Model Health Centre", where: "Abakrampa", detail: "Hospital beds, OPD materials, waste bins, weighing scales and other essential items.", status: "Delivered", when: "Jan 2026", source: "https://www.citinewsroom.com/2026/02/kwakye-ofosu-donates-medical-equipment-to-abakrampa-health-centre/", sourceName: "Citi Newsroom" },
  { title: "SHS student support", where: "Moree, Aburaman, Abakrampa", detail: "Bunk beds and desks for the schools, plus trunks, mattresses and chop boxes for new students.", status: "Delivered", when: "Oct 2025", source: "https://www.classfmonline.com/news/education/Kwakye-Ofosu-supports-SHSs-in-AAK-Constituency-with-furniture-and-student-supplies-66173", sourceName: "Class FM" },
  { title: "24-hour economy market", where: "Abura Dunkwa", detail: "Announced market centre. Hospitals in the constituency are also to be upgraded with modern equipment.", status: "Announced", when: "Dec 2025", source: "https://www.classfmonline.com/news/politics/Felix-Kwakye-Ofosu-assures-Abura-Asebu-Kwamankese-of-accelerated-development-69072", sourceName: "Class FM" },
]

export const isOverdue = (c: Case) => c.status !== "Resolved" && c.days > 7
export const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0)
export const initials = (n: string) => n.split(" ").map(p => p[0]).join("")
