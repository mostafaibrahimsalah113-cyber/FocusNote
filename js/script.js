	document.getElementById("contact-form").addEventListener("submit", function (event) {
			event.preventDefault();
			document.getElementById("form-status").textContent = "Thanks! Your message has been received.";
			this.reset();
		});