document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.querySelector("input[type='text']").value;
    const email = form.querySelector("input[type='email']").value;

    if (name && email) {
      alert(`Welcome to Sparkademy, ${name}! You're officially sparkling 🌟`);
      form.reset();
    } else {
      alert("Please fill in both fields to join the magic!");
    }
  });
});
echo "# Sparkademy" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/daoaif9-bot/Sparkademy.git
git push -u origin main