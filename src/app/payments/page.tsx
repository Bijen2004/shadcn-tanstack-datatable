import { columns, Payment } from "./columns"
import { DataTable } from "./data-table"

async function getData(): Promise<Payment[]> {
  return [
  { id: "1a2b3c4d", amount: 150, status: "pending", email: "john@example.com" },
  { id: "2b3c4d5e", amount: 300, status: "success", email: "alice@example.com" },
  { id: "3c4d5e6f", amount: 200, status: "failed", email: "mike@example.com" },
  { id: "4d5e6f7g", amount: 180, status: "pending", email: "lisa@example.com" },
  { id: "5e6f7g8h", amount: 90, status: "success", email: "emma@example.com" },
  { id: "6f7g8h9i", amount: 120, status: "processing", email: "noah@example.com" },
  { id: "7g8h9i0j", amount: 310, status: "failed", email: "ava@example.com" },
  { id: "8h9i0j1k", amount: 270, status: "success", email: "oliver@example.com" },
  { id: "9i0j1k2l", amount: 145, status: "processing", email: "sophia@example.com" },
  { id: "0j1k2l3m", amount: 500, status: "success", email: "liam@example.com" },
  { id: "aa11bb22", amount: 220, status: "failed", email: "mia@example.com" },
  { id: "bb22cc33", amount: 190, status: "pending", email: "lucas@example.com" },
  { id: "cc33dd44", amount: 250, status: "success", email: "amelia@example.com" },
  { id: "dd44ee55", amount: 80, status: "pending", email: "elijah@example.com" },
  { id: "ee55ff66", amount: 600, status: "success", email: "harper@example.com" },
  { id: "ff66gg77", amount: 110, status: "processing", email: "james@example.com" },
  { id: "gg77hh88", amount: 75, status: "failed", email: "charlotte@example.com" },
  { id: "hh88ii99", amount: 405, status: "success", email: "ben@example.com" },
  { id: "ii99jj00", amount: 320, status: "pending", email: "zoe@example.com" },
  { id: "jj00kk11", amount: 155, status: "success", email: "jacob@example.com" },
  { id: "kk11ll22", amount: 370, status: "failed", email: "lily@example.com" },
  { id: "ll22mm33", amount: 230, status: "success", email: "daniel@example.com" },
  { id: "mm33nn44", amount: 125, status: "pending", email: "ella@example.com" },
  { id: "nn44oo55", amount: 340, status: "success", email: "logan@example.com" },
  { id: "oo55pp66", amount: 275, status: "processing", email: "grace@example.com" },
  { id: "pp66qq77", amount: 410, status: "failed", email: "will@example.com" },
  { id: "qq77rr88", amount: 160, status: "success", email: "nora@example.com" },
  { id: "rr88ss99", amount: 90, status: "pending", email: "henry@example.com" },
  { id: "ss99tt00", amount: 210, status: "success", email: "scarlett@example.com" },
  { id: "tt00uu11", amount: 390, status: "failed", email: "leo@example.com" },
  { id: "uu11vv22", amount: 130, status: "pending", email: "vicky@example.com" },
  { id: "vv22ww33", amount: 520, status: "success", email: "ryan@example.com" },
  { id: "ww33xx44", amount: 240, status: "processing", email: "abby@example.com" },
  { id: "xx44yy55", amount: 430, status: "success", email: "jason@example.com" },
  { id: "yy55zz66", amount: 100, status: "pending", email: "sara@example.com" },
  { id: "zz66aa77", amount: 310, status: "failed", email: "eric@example.com" },
  { id: "aa77bb88", amount: 200, status: "success", email: "zoey@example.com" },
  { id: "bb88cc99", amount: 350, status: "pending", email: "aidan@example.com" },
  { id: "cc99dd00", amount: 95, status: "success", email: "ivy@example.com" },
  { id: "dd00ee11", amount: 280, status: "processing", email: "ethan@example.com" }
]

}

export default async function DemoPage() {
  const data = await getData()

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  )
}