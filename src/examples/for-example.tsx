import { For } from '../components/for';
import { If } from '../components/if';

interface User {
  id: number;
  name: string;
  email?: string;
}

const users: User[] = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' },
];

const User = ({ user }: { user: User }) => (
  <div className="flex flex-col gap-2 border-4 border-blue-700/20 p-4 rounded-2xl">
    <p className="text-2xl text-blue-700">{user.name}</p>
    <p className="text-xl text-blue-700/80">
      <If condition={!!user.email} else={'Email пустой'}>
        {user.email}
      </If>
    </p>
  </div>
);

const EmptyList = () => (
  <p className="text-rose-500 border-2 border-rose-500 p-4 rounded-3xl">
    Список пользователей пуст!
  </p>
);

export const ForExample = () => (
  <section>
    <For
      as="ol"
      of={users}
      className="flex flex-col gap-4"
      empty={<p>Пустой список</p>}
      keyExtractor={(user) => user.id}
    >
      {(user) => <User user={user} />}
    </For>

    <For<{
      id: number;
      name: string;
      email?: string;
    }>
      className="mt-5"
      of={[]}
      empty={EmptyList}
      keyExtractor={(user) => user.id}
    >
      {(user) => <User user={user} />}
    </For>
  </section>
);
