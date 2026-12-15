

export default function UserProfile({params} :any) {
	return (
		<>
			<div className="flex">
                <h2 className="text text-center">Profile PageI</h2>
                <p>{params.id}</p>
			</div>
		</>
	);
}
