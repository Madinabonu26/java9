
let ism = prompt("Ismingizni kiriting:");
let familiya = prompt("Familiyangizni kiriting:");
let yosh = prompt("Yoshingizni kiriting:");



document.body.innerHTML = `
    <div style="background-color:orange; color:white; padding:20px; width:400px; border-radius:15px;">
        <h1>1. Ism: ${ism}</h1>
        <h1>2. Familiya: ${familiya}</h1>
        <h1>3. Yosh: ${yosh}</h1>
    </div>
`;
