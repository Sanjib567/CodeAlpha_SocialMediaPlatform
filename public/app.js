const authForm = document.getElementById('auth-form');
const title = document.getElementById('title');
const btn = document.getElementById('btn');
const toggleLink = document.getElementById('toggle-link');

let isLogin = true;

toggleLink.addEventListener('click', () => {
    isLogin = !isLogin;
    if (!isLogin) {
        title.innerText = "Create Account";
        btn.innerText = "Join Platform";
        toggleLink.innerText = "Have an account? Log in here.";
    } else {
        title.innerText = "Social Portal";
        btn.innerText = "Sign In";
        toggleLink.innerText = "New to the platform? Join here";
    }
});

authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    const url = isLogin ? '/api/auth/login' : '/api/auth/register';

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await response.json();

        if (response.ok) {
            alert(data.message);
            if (isLogin) {
                localStorage.setItem('username', data.user);
                window.location.href = 'index.html';
            } else {
                toggleLink.click();
            }
        } else {
            alert(data.message);
        }
    } catch (err) {
        alert("Connection error.");
    }
});