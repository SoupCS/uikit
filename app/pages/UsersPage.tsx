import { Button, Pagination } from "@ui";
import { useEffect, useState } from "react";
import "./users.scss";
import { UserCard } from "./users/UserCard";
import { UserFilters, type Filters } from "./users/UserFilters";
import { UserModal } from "./users/UserModal";
import { fullName, type User } from "./users/user";

const apiUrl =
  "https://randomuser.me/api/?results=40&inc=gender,name,location,email,login,dob,registered,phone,cell,picture";
const pageSize = 4;
const initialFilters = { search: "", gender: "", country: "", sortOrder: "" };

export function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [attempt, setAttempt] = useState(0);
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        const response = await fetch(apiUrl, { signal: controller.signal });
        if (!response.ok) throw new Error("Ошибка запроса");

        const data = await response.json();
        if (!Array.isArray(data.results))
          throw new Error("Некорректный ответ API");

        if (!controller.signal.aborted) {
          setUsers(data.results);
          setStatus("ready");
        }
      } catch {
        if (!controller.signal.aborted) setStatus("error");
      }
    }

    loadUsers();
    return () => controller.abort();
  }, [attempt]);

  const countries = [
    ...new Set(users.map((user) => user.location.country)),
  ].sort();
  const query = filters.search.trim().toLowerCase();
  const filteredUsers = users.filter((user) => {
    const text = `${fullName(user)} ${user.email}`.toLowerCase();
    return (
      text.includes(query) &&
      (!filters.gender || user.gender === filters.gender) &&
      (!filters.country || user.location.country === filters.country)
    );
  });

  if (filters.sortOrder === "asc") {
    filteredUsers.sort((a, b) => a.dob.age - b.dob.age);
  } else if (filters.sortOrder === "desc") {
    filteredUsers.sort((a, b) => b.dob.age - a.dob.age);
  }

  const pageCount = Math.ceil(filteredUsers.length / pageSize);
  const start = (page - 1) * pageSize;
  const visibleUsers = filteredUsers.slice(start, start + pageSize);

  function changeFilters(nextFilters: Filters) {
    setFilters(nextFilters);
    setPage(1);
  }

  function retry() {
    setStatus("loading");
    setAttempt(attempt + 1);
  }

  return (
    <section className="users-page" aria-label="Список пользователей">
      <UserFilters
        filters={filters}
        countries={countries}
        onChange={changeFilters}
        onReset={() => changeFilters(initialFilters)}
      />

      {status === "loading" && (
        <p className="users-message" role="status">
          Загрузка пользователей…
        </p>
      )}
      {status === "error" && (
        <div className="users-message" role="alert">
          <p>Не удалось загрузить пользователей.</p>
          <Button onClick={retry}>Повторить</Button>
        </div>
      )}
      {status === "ready" && (
        <>
          <p className="users-count" aria-live="polite">
            Найдено: {filteredUsers.length}
            {filteredUsers.length > 0 &&
              ` · Показано ${start + 1}–${start + visibleUsers.length}`}
          </p>
          {filteredUsers.length === 0 && (
            <p className="users-message">Пользователи не найдены.</p>
          )}
          <div className="users-grid">
            {visibleUsers.map((user) => (
              <UserCard
                key={user.login.uuid}
                user={user}
                onOpen={() => setSelectedUser(user)}
              />
            ))}
          </div>
          <div className="users-pagination">
            <Pagination
              page={page}
              pageCount={pageCount}
              onPageChange={setPage}
              label="Страницы пользователей"
            />
          </div>
        </>
      )}

      <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
    </section>
  );
}
