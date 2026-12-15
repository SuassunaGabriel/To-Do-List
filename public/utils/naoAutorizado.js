function naoAutorizado() {

    localStorage.removeItem("token")
    window.location.href = "login.html";

}

export default naoAutorizado