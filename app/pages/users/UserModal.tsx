import { Modal } from "@ui";
import { fullName, genderLabel, type User } from "./user";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("ru-RU");
}

function UserDetails({ user }: { user: User }) {
  const { street, city, state, postcode, country } = user.location;
  const address = `${street.number} ${street.name}, ${city}, ${state}, ${postcode}, ${country}`;

  return (
    <>
      <img
        className="user-detail-photo"
        src={user.picture.large}
        alt={`Фото ${fullName(user)}`}
        width={128}
        height={128}
      />
      <div className="user-details">
        <div className="user-summary">
          <span className="user-gender" data-gender={user.gender}>
            {genderLabel(user)}
          </span>
          <span>Возраст: {user.dob.age}</span>
        </div>
        <dl>
          <dt>Дата рождения</dt>
          <dd>{formatDate(user.dob.date)}</dd>
          <dt>Почта</dt>
          <dd>{user.email}</dd>
          <dt>Телефон</dt>
          <dd>{user.phone}</dd>
          <dt>Мобильный</dt>
          <dd>{user.cell}</dd>
          <dt>Адрес</dt>
          <dd>{address}</dd>
          <dt>Регистрация</dt>
          <dd>{formatDate(user.registered.date)}</dd>
        </dl>
      </div>
    </>
  );
}

export function UserModal({ user, onClose }: { user: User | null; onClose: () => void }) {
  return (
    <Modal
      className="user-modal"
      open={user !== null}
      title={user ? fullName(user) : "Пользователь"}
      onClose={onClose}
    >
      {user && <UserDetails user={user} />}
    </Modal>
  );
}
