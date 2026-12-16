export default async function UserProfile({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;

	return (
		<div className="flex flex-col items-center">
			<h2 className="text-center">Profile Page</h2>
			<p>User ID: {id}</p>
		</div>
	);
}
