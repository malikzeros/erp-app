"use client";

import { useUserController } from "../controller/useUserController";
import { UserList } from "../component/UserList";

export default function HomePage() {
  const { users, loading } = useUserController();

  return (
    <div className="container py-5">
      <div className="d-flex align-items-center mb-4">
        <i className="bi bi-cloud-download text-primary fs-1 me-3"></i>
        <div>
          <h1 className="mb-0">Data Internet</h1>
          <p className="text-muted">Hasil fetching dari JSONPlaceholder API</p>
        </div>
      </div>

      <UserList users={users} loading={loading} />
    </div>
  );
}
