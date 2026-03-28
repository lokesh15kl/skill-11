import { useEffect, useState } from 'react'

function LocalUserList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchLocalUsers = async () => {
      try {
        setError('')
        setLoading(true)
        const response = await fetch('/users.json')

        if (!response.ok) {
          throw new Error('Failed to load local users.')
        }

        const data = await response.json()
        setUsers(data)
      } catch (err) {
        setError(err.message || 'Something went wrong while reading local data.')
      } finally {
        setLoading(false)
      }
    }

    fetchLocalUsers()
  }, [])

  return (
    <section className="card">
      <h2>Local Users (public/users.json)</h2>

      {loading && <p className="status">Loading local users...</p>}
      {error && <p className="status error">{error}</p>}

      {!loading && !error && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default LocalUserList