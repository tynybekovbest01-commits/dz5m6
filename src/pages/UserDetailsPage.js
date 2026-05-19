import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Loader from '../components/Loader';

function UserDetailsPage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadUser() {
      try {
        setIsLoading(true);
        setError('');

        const response = await fetch(`https://fakestoreapi.com/users/${id}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Could not load user details.');
        }

        const data = await response.json();

        if (!data.id) {
          throw new Error('User was not found.');
        }

        setUser(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong while loading.');
          setUser(null);
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadUser();

    return () => controller.abort();
  }, [id]);

  return (
    <main className="page-shell">
      <section className="panel">
        <Link className="home-link" to="/">
          Go Home
        </Link>

        {isLoading ? (
          <Loader label="Loading user details..." />
        ) : error ? (
          <p className="message error-message">{error}</p>
        ) : !user ? (
          <p className="message error-message">User was not found.</p>
        ) : (
          <article className="details-card">
            <p className="eyebrow">User #{user.id}</p>
            <h1 className="page-title">
              {user.name?.firstname} {user.name?.lastname}
            </h1>
            <dl className="details-list">
              <div className="detail-row">
                <dt>Username</dt>
                <dd>{user.username}</dd>
              </div>
              <div className="detail-row">
                <dt>Email</dt>
                <dd>{user.email}</dd>
              </div>
              <div className="detail-row">
                <dt>Phone</dt>
                <dd>{user.phone}</dd>
              </div>
              <div className="detail-row">
                <dt>Address</dt>
                <dd>
                  {user.address?.city}, {user.address?.street},{' '}
                  {user.address?.number}, {user.address?.zipcode}
                </dd>
              </div>
              <div className="detail-row">
                <dt>Location</dt>
                <dd>
                  {user.address?.geolocation?.lat},{' '}
                  {user.address?.geolocation?.long}
                </dd>
              </div>
            </dl>
          </article>
        )}
      </section>
    </main>
  );
}

export default UserDetailsPage;
