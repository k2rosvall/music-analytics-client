export default function SignUpForm () {
	function handleSubmit(e) {
		//Prevent the browser from reloading
		e.preventDefault();

		//Read the form data
		const form = e.target;
		registerUser(form)
  }


	async function registerUser(form){
		const url = "/api/user"

		const formData = new FormData(form);

		const body = {
			user: {
				email_address: formData.get('email'),
				password: formData.get('password'),
				password_confirmation: formData.get('passwordConfirmation')
			}
		}

		try {
			const response = await fetch(url, {
				method: form.method,
				headers: {
    			"Content-Type": "application/json",
  			}
				, body: JSON.stringify(body) });

			if(!response.ok){
				throw new Error(`Response status ${response.status}`)
			}

			const result = await response.json()
			console.log(result)
		} catch(error){
			console.error(error.message)
		}
	}

	return (
		<>
			<form method="post" onSubmit={handleSubmit}>
				<input type="email" name="email" placeholder="Enter email"></input>
				<input type="password" name="password" placeholder="Enter password"></input>
				<input type="password" name="passwordConfirmation" placeholder="Enter password Confirmation"></input>
				<input type="submit" name="submit"/>
			</form>
		</>
	);
}