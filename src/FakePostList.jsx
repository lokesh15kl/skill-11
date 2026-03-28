import axios from 'axios'
import { useEffect, useMemo, useState } from 'react'

function FakePostList() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedUser, setSelectedUser] = useState('all')

  const loadPosts = async () => {
    try {
      setError('')
      setLoading(true)
      const response = await axios.get('https://dummyjson.com/posts')
      setPosts(response.data.posts || [])
    } catch {
      setError('Unable to load posts from fake API.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPosts()
  }, [])

  const userOptions = useMemo(() => {
    return [...new Set(posts.map((post) => post.userId))].sort((a, b) => a - b)
  }, [posts])

  const filteredPosts = useMemo(() => {
    if (selectedUser === 'all') return posts
    return posts.filter((post) => String(post.userId) === selectedUser)
  }, [posts, selectedUser])

  return (
    <section className="card">
      <div className="card-head">
        <h2>Fake API Posts (DummyJSON + axios)</h2>
        <button className="btn" onClick={loadPosts}>
          Refresh
        </button>
      </div>

      <div className="filters">
        <label htmlFor="userFilter">Filter by userId:</label>
        <select
          id="userFilter"
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
        >
          <option value="all">All Users</option>
          {userOptions.map((id) => (
            <option key={id} value={id}>
              User {id}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="status">Loading posts...</p>}
      {error && <p className="status error">{error}</p>}

      {!loading && !error && (
        <ul className="post-list">
          {filteredPosts.map((post) => (
            <li key={post.id} className="post-item">
              <h3>{post.title}</h3>
              <p>{post.body}</p>
              <span className="meta">userId: {post.userId}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default FakePostList