import { mockApplications } from '../../data/mockdata'

function getStatusStyle(status) {
  switch (status) {
    case "Selected":
      return "bg-green-100 text-green-700"
    case "Shortlisted":
      return "bg-blue-100 text-blue-700"
    case "Interview":
      return "bg-purple-100 text-purple-700"
    case "Under Review":
      return "bg-yellow-100 text-yellow-700"
    case "Rejected":
      return "bg-red-100 text-red-700"
    default:
      return "bg-gray-100 text-gray-700"
  }
}
function Applications() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Applications</h1>
      <div>
        {mockApplications.map((app) => (
          <div key={app.id} className="border rounded-lg p-4 mb-3">
            <h2 className="font-semibold">{app.title}</h2>
            <p className="text-gray-600">{app.company} · {app.type}</p>
            <p className="text-sm text-gray-500">Applied on: {app.appliedDate}</p>
            <span className={`text-xs font-medium px-2 py-1 rounded-full !bg-blue-100 !text-blue-700`}></span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Applications
