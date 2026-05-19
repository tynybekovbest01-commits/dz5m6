import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';

const USERS_URL = 'https://fakestoreapi.com/users';

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        setIsLoading(true);
        setError('');

        const response = await fetch(USERS_URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error('Could not load users.');
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong while loading.');
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadUsers();

    return () => controller.abort();
  }, []);

  return (
    <main className="page-shell">
      <section className="panel">
        {isLoading ? (
          <Loader label="Loading users..." />
        ) : error ? (
          <p className="message error-message">{error}</p>
        ) : (
          <ul className="users-list">
            {users.map((user) => (
              <li className="user-card" key={user.id}>
                <span className="user-id">#{user.id}</span>
                <Link className="user-link" to={`/users/${user.id}`}>
                  {user.username}
                </Link>
                <p className="user-name">
                  {user.name?.firstname} {user.name?.lastname}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default UsersPage;
