//  DOM Lines
var siteName = document.getElementById('siteName');
var siteUrl = document.getElementById('siteUrl');
var tableContent = document.getElementById('tableContent');
//  array
var favSites = [];
if (localStorage.getItem('BookMark')) {
    favSites = JSON.parse(localStorage.getItem('BookMark'))
    displayFavSites();
}



// functions
// create function
function createFavSite() {
    if (checkSName(siteName) & checkSUrl(siteUrl)) {

        var favSite = {
            S_name: siteName.value,
            S_url: siteUrl.value
        }
    }

    favSites.push(favSite);
    localStorage.setItem('BookMark', JSON.stringify(favSites))
    clearInputs();
    displayFavSites();

}
// clear inputs function

function clearInputs() {
    siteName.value = '';
    siteUrl.value = '';
}

// display function
function displayFavSites() {
    var cartona = ``;
    for (var i = 0; i < favSites.length; i++) {
        cartona += `<tr>
                            <td>${i}</td>
                            <td>${favSites[i].S_name}</td>
                            <td>
                               <button onclick="visitFavSite(${favSites[i].S_url})" type="button" class="btn btn-green px-2">
                                    <i class="fa-solid fa-eye pe-2"></i>
                                    Visit
                                </button>
                            </td>
                            <td>
                                <button onclick="deleteFavSite(${i})" type="button" class="btn btn-danger px-2">
                                    <i class="fa-solid fa-trash-can"></i>
                                    Delete
                                </button>

                            </td>
                        </tr>`

    }
    tableContent.innerHTML = cartona

}
// delete function
function deleteFavSite(index) {
    favSites.splice(index, 1);
    localStorage.setItem('BookMark', JSON.stringify(favSites))
    displayFavSites();
}
// visit function
function visitFavSite(url) {
    window.location.href = url;
}
// validation function
// validate Site Name
function checkSName(inputValue) {
    var SNameRegex = /^\w{3,20}/i;
    if (SNameRegex.test(inputValue)) {
        siteName.classList.remove('is-invalid');
        siteName.classList.add('is-valid');
        siteName.nextElementSibling.classList.add('d-none');
    }
    else {
        siteName.classList.remove('is-valid');
        siteName.classList.add('is-invalid');
        siteName.nextElementSibling.classList.remove('d-none');

    }
}
// validate Site URL
function checkSUrl(inputUrl) {
    var SUrlRegex = /^https:\/\/www.[a-z]{3,20}\.com$/i;
    if (SUrlRegex.test(inputUrl)) {
        siteUrl.classList.remove('is-invalid');
        siteUrl.classList.add('is-valid');
        siteUrl.nextElementSibling.classList.add('d-none');

    }
    else {
        siteUrl.classList.remove('is-valid');
        siteUrl.classList.add('is-invalid');
        siteUrl.nextElementSibling.classList.remove('d-none');

    }

}