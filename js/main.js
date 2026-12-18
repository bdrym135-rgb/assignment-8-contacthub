

// ==================================create============================================
 var favoritesCount=document.getElementById("favoritesCount")
    var listEl = document.getElementById("emergencyList");
      var countEl = document.getElementById("emergencyCount");
var contactsCount=document.getElementById("contactsCount")
    

var addfullName=document.getElementById("fullName")

var adddphoneNumber=document.getElementById("phoneNumber")
var addemailAddress=document.getElementById("emailAddress")
var addaddress=document.getElementById("address")
var addgroup=document.getElementById("group")
var addnotes=document.getElementById("notes")
var saveContactBtn=document.getElementById("saveContactBtn")
 var updateContactBtn=document.getElementById("updateContactBtn")
var photoInput =document.getElementById("photoInput")
var rowData=document.getElementById("rowData")
var addContactModal=document.getElementById("addContactModal")

var saveContact=document.getElementById("saveContactBtn")

var updateContact=document.getElementById("updateContactBtn")

// ===========================totalcount===============
var totalContacts=document.getElementById("totalContacts")

// ===========================sereach==========================
var searchInput =document.getElementById("searchInput")
var favorite =document.getElementById("favoritesList")

var contactlist=[]
var getcontactfromlocalstoragedata=localStorage.getItem("contactdata")
if(getcontactfromlocalstoragedata){

    contactlist=JSON.parse(getcontactfromlocalstoragedata)
    displaycontact()
counttotal()
emergancy()
favorites()
}


function addcontact(){
if(validall()){

  
var contactobject={

    name:addfullName.value,
    Number:adddphoneNumber.value,
    email:addemailAddress.value,
    adress:addaddress.value,
    notes:addnotes.value,
    image: photoInput.files[0]  ? "./images/" +  photoInput.files[0].name   : getInitials(),



    // fav : 
emergency:document.getElementById("isEmergency").checked,
favorite:document.getElementById("isFavorite").checked

}

contactlist.push(contactobject)
displaycontact()
clear()

localStorage.setItem("contactdata",JSON.stringify(contactlist))
emergancy()
counttotal()

var modalInstance = bootstrap.Modal.getInstance(addContactModal) || new bootstrap.Modal(addContactModal);
modalInstance.hide();

Swal.fire({
  title: "Good job!",
  text: "You clicked the button!",
  icon: "success"
});
clear()
}
}

function displaycontact(){
var box=""
for(var i=0;i<contactlist.length;i++){

    box +=`
    
      <div class="contact-card">
                <div class="contact-header">
                 <div class="contact-avatar bg-danger ${contactlist[i].favorite ? 'favorite' : ''} ${contactlist[i].emergency ? 'emergency' : ''}">
  ${
    contactlist[i].image
      ? `<img src="${contactlist[i].image}" alt="${contactlist[i].name}" class="w-100 h-100 rounded-2">`
      : getInitials(contactlist[i].name)
  }
</div>
                  <div class="contact-info">
                    <h4>${contactlist[i].name}</h4>
                  </div>
                </div>
                <div class="contact-details">
                  <div class="contact-detail phone">
                    <i class="fas fa-phone"></i>
                    <span>${contactlist[i].Number}</span>
                  </div>
                  <div class="contact-detail email">
                    <i class="fas fa-envelope"></i>
                    <span>${contactlist[i].email}</span>
                  </div>
                  <div class="contact-detail address">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${contactlist[i].adress}</span>
                  </div>
                </div>
                <div class="contact-tags">
                  <span class="tag other">Other</span>
                </div>
                <div class="contact-actions">
                <button onclick="callContact('${contactlist[i].Number}')" class="contact-action call" title="Call">
                  <i class="fas fa-phone"></i>
                </button>
                  <button class="contact-action email" title="Email <button class="contact-action email" title="Email" onclick="window.location.href='mailto:${contactlist[i].email}'">
                    <i class="fas fa-envelope"></i>
                  </button>
                  <button onclick="addfavourite(${i})" class="contact-action favorite" title="Favorite">
                    <i class=" ${contactlist[i].favorite ? 'fas fa-star text-warning' : 'far fa-star'}"></i>

                  </button>
                  <button onclick="  updateemergancy(${i})" class="contact-action emergency" title="Emergency">
                    <i class=" ${contactlist[i].emergency ? 'fas fa-heart text-danger' : 'far fa-heart'}"></i>
                  </button>
                  <button onclick="readtoupdate(${i})"class="contact-action" title="Edit">
                    <i class="fas fa-edit"></i>
                  </button>
                  <button onclick=" deletecontant(${i})"class="contact-action delete" title="Delete">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>
    `

}
rowData.innerHTML=box
}






function emergancy() {
 

  var box = "";
  var count = 0;

  for (var i = 0; i < contactlist.length; i++) {
    if (contactlist[i].emergency === true) {
      count++;
      box += `
      
                <div class="sidebar-contact-card">
                  <div class="sidebar-contact-avatar" style="background: #3b82f6">
                    SG
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${contactlist[i].name}</h5>
                    <p>${contactlist[i].Number}</p>
                  </div>
                  <button class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                  </button>
                </div>

      `;
    }
  }

    if (listEl) {
      listEl.innerHTML = box === "" ? "<p>No emergency contacts</p>" : box;
    }

  if (countEl) countEl.textContent = count;
}




function updateemergancy(index){
  
  if(typeof index==="number"&&contactlist[index]){
    contactlist[index].emergency=!contactlist[index].emergency
    localStorage.setItem("contactdata",JSON.stringify(contactlist))
    emergancy()
  displaycontact()
    

  }

}


function clear(){

    addfullName.value="",
     adddphoneNumber.value="",
      addemailAddress.value="",
       addaddress.value="",
    addnotes.value="",
    photoInput.value=""

}

function deletecontant(index){

  
  Swal.fire({
    title: "Delete contact?",
    text: `Are you sure you want to delete ${contactlist[index].name}? This action cannot be undone.`,
    showCancelButton: true,
    confirmButtonText: "Yes,Delete it",
    confirmButtonColor:"#dc3545",
    cancelButtonText: "No"
  }).then(function (result) {
    if (result.isConfirmed) {
      // كود الحذف هنا
      
      contactlist.splice(index,1)
      displaycontact()
      localStorage.setItem("contactdata",JSON.stringify(contactlist))
      counttotal()
      emergancy()
      favorites()

  }
});
}

function readtoupdate(index){

    updateindex=index

    addfullName.value=contactlist[index].name,
    adddphoneNumber.value=contactlist[index].Number,
    addemailAddress.value=contactlist[index].email,
    addaddress.value=contactlist[index].adress,
    addnotes.value=contactlist[index].notes
    

updateContact.classList.remove("d-none")
saveContact.classList.add("d-none")


var modalInstance = bootstrap.Modal.getInstance(addContactModal) || new bootstrap.Modal(addContactModal);
modalInstance.show();


}

var updateindex=""


function update(){

var contactobject={

    name:addfullName.value,
    Number:adddphoneNumber.value,
    email:addemailAddress.value,
    adress:addaddress.value,
    notes:addnotes.value,
   image: photoInput.files[0]  ? "./images/" +  photoInput.files[0].name   : getInitials(),

   emergency:document.getElementById("isEmergency").checked,
favorite:document.getElementById("isFavorite").checked,


}

contactlist.splice(updateindex,1,contactobject)
displaycontact()
clear()
localStorage.setItem("contactdata",JSON.stringify(contactlist))
    counttotal()
    emergancy()
    favorites()
    updateContact.classList.add("d-none")
    saveContact.classList.remove("d-none")
    var modalInstance = bootstrap.Modal.getInstance(addContactModal)
modalInstance.hide();
Swal.fire({
  title: "Updated",
  
  icon: "success",
  confirmButtonText:"Contact Updated Sussessfully"
});
}


function counttotal(){
    
    totalContacts.textContent=contactlist.length
    contactsCount.textContent=contactlist.length

}

function sereach(){
var usertext=searchInput.value

var box=""
for(var i=0;i<contactlist.length;i++){


if(contactlist[i].name.toLowerCase().includes(usertext.toLowerCase())||
contactlist[i].Number.toLowerCase().includes(usertext.toLowerCase())||
contactlist[i].email.toLowerCase().includes(usertext.toLowerCase())){

    
    box +=`
    
      <div class="contact-card">
                <div class="contact-header">
                  <div class="contact-avatar  bg-danger avatar ${contactlist[i].favorite ? 'favorite' : ''} ${contactlist[i].emergency ? 'emergency' : ''}">
                    ${getInitials(contactlist[i].name)}
                  </div>
                  <div class="contact-info">
                    <h4>${contactlist[i].name}</h4>
                  </div>
                </div>
                <div class="contact-details">
                  <div class="contact-detail phone">
                    <i class="fas fa-phone"></i>
                    <span>${contactlist[i].Number}</span>
                  </div>
                  <div class="contact-detail email">
                    <i class="fas fa-envelope"></i>
                    <span>${contactlist[i].email}</span>
                  </div>
                  <div class="contact-detail address">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${contactlist[i].adress}</span>
                  </div>
                </div>
                <div class="contact-tags">
                  <span class="tag other">Other</span>
                </div>
                <div class="contact-actions">
                <button onclick="callContact('${contactlist[i].Number}')" class="contact-action call" title="Call">                  <i class="fas fa-phone"></i>
                </button>
                  <i class="fas fa-phone"></i>
                </button>
                  <button class="contact-action email" title="Email">
                    <i class="fas fa-envelope"></i>
                  </button>
                  <button onclick="addfavourite(${i})" class="contact-action favorite" title="Favorite">
                    <i class=" ${contactlist[i].favorite ? 'fas fa-star text-warning' : 'far fa-star'}"></i>

                  </button>
                  <button onclick="  updateemergancy(${i})" class="contact-action emergency" title="Emergency">
                    <i class=" ${contactlist[i].emergency ? 'fas fa-heart text-danger' : 'far fa-heart'}"></i>
                  </button>
                  <button onclick="readtoupdate(${i})"class="contact-action" title="Edit">
                    <i class="fas fa-edit"></i>
                  </button>
                  <button onclick=" deletecontant(${i})"class="contact-action delete" title="Delete">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>
    `
}

}
rowData.innerHTML=box

}


// ======================================= start-favourite==================================

function favorites() {
 

  var box = "";
  var count = 0;

  for (var i = 0; i < contactlist.length; i++) {
    if (contactlist[i].favorite === true) {
      count++;
      box += `
      
                <div class="sidebar-contact-card">
                  <div class="sidebar-contact-avatar" style="background: #3b82f6">
                    SG
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${contactlist[i].name}</h5>
                    <p>${contactlist[i].Number}</p>
                  </div>
                  <button class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                  </button>
                </div>

      `;
    }
  }

    if (favorite) {
      favorite.innerHTML = box === "" ? "<p>No favorite contacts</p>" : box;
    }

  if (favoritesCount) favoritesCount.textContent = count;
}




function addfavourite(index){
  
  if(typeof index==="number"&&contactlist[index]){
    contactlist[index].favorite=!contactlist[index].favorite
    localStorage.setItem("contactdata",JSON.stringify(contactlist))
    favorites()
  displaycontact()
    

  }

}
// ======================================= end-favourite==================================

// ======================================start-regix===========================================


function regexname(){

 var productNameregix=/^[a-zA-Z\s]{2,50}$/
  var name=addfullName.value
  // console.log(productNameregix.test(name))
  
  if(productNameregix.test(name)){


console.log("VALID DATA")
addfullName.classList.add("is-valid")
    addfullName.classList.remove("is-invalid")
    document.getElementById("masgnam").classList.add("d-none")
    
return true

  }else{
    console.log("invalid data")
    addfullName.classList.add("is-invalid")
addfullName.classList.remove("is-valid")
    document.getElementById("masgnam").classList.remove("d-none")
    
return false
  }
  

}
addfullName.addEventListener("blur",regexname)

function validprice(){

  var productregixnumberphone=/^0[0-9]{10}$/
  var numberphone=adddphoneNumber.value
  
  if(productregixnumberphone.test(numberphone)){
    
    console.log("valid")
    adddphoneNumber.classList.add("is-valid")
    adddphoneNumber.classList.remove("is-invalid")
    
    document.getElementById("masgp").classList.add("d-none")
return true
  }else{
        console.log("valid")
  adddphoneNumber.classList.remove("is-valid")
  adddphoneNumber.classList.add("is-invalid")
    document.getElementById("masgp").classList.remove("d-none")
return false
  }
}


adddphoneNumber.addEventListener("blur",validprice)


function validEmail() {
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var email = addemailAddress.value;

  if (emailRegex.test(email)) {
    addemailAddress.classList.add("is-valid");
    addemailAddress.classList.remove("is-invalid");
    masge
        document.getElementById("masge").classList.add("d-none")

    return true;
  } else {
    addemailAddress.classList.remove("is-valid");
    addemailAddress.classList.add("is-invalid");
        document.getElementById("masge").classList.remove("d-none")

    return false;
  }
}
addemailAddress.addEventListener("blur", validEmail);


function validAddress() {
  var regex = /^[a-zA-Z0-9\s]{3,100}$/;

  if (regex.test(addaddress.value.trim())) {
    addaddress.classList.add("is-valid");
    addaddress.classList.remove("is-invalid");
    return true;
  } else {
    addaddress.classList.add("is-invalid");
    addaddress.classList.remove("is-valid");
    return false;
  }
}

addaddress.addEventListener("input", validAddress);
function validall() {

  return regexname() && validprice() && validEmail() && validAddress();
}


// ======================================End-regix===========================================

function getInitials(fullName) {
  if (!fullName) return "??";

  // 1. إزالة المسافات الزائدة وتقسيم الاسم لكلمات
  const words = fullName.trim().split(/\s+/);

  // 2. أخذ أول حرف من الكلمة الأولى
  const firstLetter = words[0][0];

  // 3. لو فيه اسم تاني ناخد أول حرف منه
  const secondLetter = words.length > 1 ? words[1][0] : "";

  // 4. دمج الحروف وتحويلهم لـ Capital
  return (firstLetter + secondLetter).toUpperCase();
}
function goToContacts() {
window.location.href = `tel:${contact.phone}`;}
