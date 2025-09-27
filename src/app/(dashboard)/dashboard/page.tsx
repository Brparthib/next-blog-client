import { authOptions } from "@/helpers/authOptions";
import { getUserSession } from "@/helpers/getUserSession";
import { getServerSession } from "next-auth";

export default async function DashboardHome() {
  const userName = "To The Next Blog";
  const quote = "The secret of getting ahead is getting started. – Mark Twain";

  const session = await getUserSession();
  console.log(session?.user?.id);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 p-6 w-full">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Welcome, {session?.user?.name || userName}!
      </h1>
      {session?.user?.email && (
        <p className="text-lg text-gray-600 italic text-center">
          {session?.user?.email}
        </p>
      )}
      <p className="text-lg text-gray-600 italic text-center">{quote}</p>
    </div>
  );
}
