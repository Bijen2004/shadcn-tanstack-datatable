import { columns, Ticket } from "./columns"
import { DataTable } from "./data-table"

async function getData(): Promise<Ticket[]> {
  return [
    {
        id: '#3437',
        subject: 'Payment gateway failure',
        customerName: 'Celia Rosa',
        status: 'In Progress',
        priority: 'Critical',
        assignedTo: 'Emily Chen',
        lastUpdated: 'Jan 8, 2025'
    },
    {
        id: '#3436',
        subject: 'Order return issue',
        customerName: 'Ivy Day',
        status: 'Open',
        priority: 'High',
        assignedTo: 'Jane Smith',
        lastUpdated: 'Jan 7, 2025'
    },
    {
        id: '#3435',
        subject: 'Unable to access account',
        customerName: 'Alice Williams',
        status: 'Open',
        priority: 'High',
        assignedTo: 'David Chen',
        lastUpdated: 'Jan 7, 2025'
    },
    {
        id: '#3434',
        subject: 'Feature request: Dark mode',
        customerName: 'Charlie Brown',
        status: 'In Progress',
        priority: 'Low',
        assignedTo: 'Unassigned',
        lastUpdated: 'Jan 7, 2025'
    },
    {
        id: '#3433',
        subject: 'Question about billing',
        customerName: 'Dana Miller',
        status: 'In Progress',
        priority: 'Medium',
        assignedTo: 'Emily Rodriguez',
        lastUpdated: 'Jan 6, 2025'
    },
    {
        id: '#3432',
        subject: 'Bug in mobile app interface',
        customerName: 'Eva Johnson',
        status: 'Resolved',
        priority: 'High',
        assignedTo: 'Jane Smith',
        lastUpdated: 'Jan 6, 2025'
    },
    {
        id: '#3431',
        subject: 'Mobile app crashing on startup',
        customerName: 'Grace Lee',
        status: 'Resolved',
        priority: 'High',
        assignedTo: 'David Chen',
        lastUpdated: 'Jan 5, 2025'
    },
    {
        id: '#3430',
        subject: 'How to reset my password?',
        customerName: 'Henry Wilson',
        status: 'Closed',
        priority: 'Low',
        assignedTo: 'Support Bot',
        lastUpdated: 'Jan 5, 2025'
    },
    {
        id: '#3429',
        subject: 'Issue with automated workflow',
        customerName: 'Ivy Davis',
        status: 'In Progress',
        priority: 'Medium',
        assignedTo: 'Emily Rodriguez',
        lastUpdated: 'Jan 11, 2025'
    },
    {
        id: '#3428',
        subject: 'Feedback on new UI design',
        customerName: 'Jack Taylor',
        status: 'Resolved',
        priority: 'Low',
        assignedTo: 'Jane Smith',
        lastUpdated: 'Jan 11, 2025'
    },
    {
        id: '#3427',
        subject: 'Request for data export',
        customerName: 'Karen Martinez',
        status: 'Open',
        priority: 'Medium',
        assignedTo: 'David Chen',
        lastUpdated: 'Jan 12, 2025'
    },{
        id: '#3437',
        subject: 'Payment gateway failure',
        customerName: 'Celia Rosa',
        status: 'In Progress',
        priority: 'Critical',
        assignedTo: 'Emily Chen',
        lastUpdated: 'Jan 8, 2025'
    },
    {
        id: '#3436',
        subject: 'Order return issue',
        customerName: 'Ivy Day',
        status: 'Open',
        priority: 'High',
        assignedTo: 'Jane Smith',
        lastUpdated: 'Jan 7, 2025'
    },
    {
        id: '#3435',
        subject: 'Unable to access account',
        customerName: 'Alice Williams',
        status: 'Open',
        priority: 'High',
        assignedTo: 'David Chen',
        lastUpdated: 'Jan 7, 2025'
    },
    {
        id: '#3434',
        subject: 'Feature request: Dark mode',
        customerName: 'Charlie Brown',
        status: 'In Progress',
        priority: 'Low',
        assignedTo: 'Unassigned',
        lastUpdated: 'Jan 7, 2025'
    },
    {
        id: '#3433',
        subject: 'Question about billing',
        customerName: 'Dana Miller',
        status: 'In Progress',
        priority: 'Medium',
        assignedTo: 'Emily Rodriguez',
        lastUpdated: 'Jan 6, 2025'
    },
    {
        id: '#3432',
        subject: 'Bug in mobile app interface',
        customerName: 'Eva Johnson',
        status: 'Resolved',
        priority: 'High',
        assignedTo: 'Jane Smith',
        lastUpdated: 'Jan 6, 2025'
    },
    {
        id: '#3431',
        subject: 'Mobile app crashing on startup',
        customerName: 'Grace Lee',
        status: 'Resolved',
        priority: 'High',
        assignedTo: 'David Chen',
        lastUpdated: 'Jan 5, 2025'
    },
    {
        id: '#3430',
        subject: 'How to reset my password?',
        customerName: 'Henry Wilson',
        status: 'Closed',
        priority: 'Low',
        assignedTo: 'Support Bot',
        lastUpdated: 'Jan 5, 2025'
    },
    {
        id: '#3429',
        subject: 'Issue with automated workflow',
        customerName: 'Ivy Davis',
        status: 'In Progress',
        priority: 'Medium',
        assignedTo: 'Emily Rodriguez',
        lastUpdated: 'Jan 11, 2025'
    },
    {
        id: '#3428',
        subject: 'Feedback on new UI design',
        customerName: 'Jack Taylor',
        status: 'Resolved',
        priority: 'Low',
        assignedTo: 'Jane Smith',
        lastUpdated: 'Jan 11, 2025'
    },
    {
        id: '#3427',
        subject: 'Request for data export',
        customerName: 'Karen Martinez',
        status: 'Open',
        priority: 'Medium',
        assignedTo: 'David Chen',
        lastUpdated: 'Jan 12, 2025'
    }
  ]
}

export default async function TicketsPage() {
  const data = await getData()

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6">Support Tickets</h1>
      <DataTable columns={columns} data={data} searchableColumns={['subject','status']} />
    </div>
  )
}