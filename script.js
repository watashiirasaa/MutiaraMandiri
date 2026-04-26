<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyCnSPkJAJJ8rxZthkU8u8St2fd_lf3FvsA",
    authDomain: "mutiara-mandiri.firebaseapp.com",
    projectId: "mutiara-mandiri",
    storageBucket: "mutiara-mandiri.firebasestorage.app",
    messagingSenderId: "547055307222",
    appId: "1:547055307222:web:26ad7b7b993e358e777c77",
    measurementId: "G-TVTZFZDZQ0"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// MODAL
function openUpload(){
document.getElementById('uploadModal').style.display='flex';
}
function closeUpload(){
document.getElementById('uploadModal').style.display='none';
}

// UPLOAD
function uploadPost(){
let name = document.getElementById('username').value;
let caption = document.getElementById('caption').value;
let file = document.getElementById('file').files[0];

if(!file || !name) return;

let reader = new FileReader();
reader.onload = function(e){
db.collection('posts').add({
name, caption, image:e.target.result, likes:0, created:Date.now()
});
closeUpload();
}
reader.readAsDataURL(file);
}

// LOAD POSTS
db.collection('posts').orderBy('created','desc')
.onSnapshot(snap=>{
let feed = document.getElementById('feed');
feed.innerHTML='';

snap.forEach(doc=>{
let d = doc.data();

let div = document.createElement('div');
div.className='post';

div.innerHTML=`
<img src="${d.image}">
<div class="post-content">
<h4>${d.name}</h4>
<p>${d.caption}</p>

<div class="actions">
<button onclick="like('${doc.id}',${d.likes})">❤️ ${d.likes}</button>
</div>

<div class="comments" id="comments-${doc.id}"></div>

<div class="comment-box">
<input id="c-${doc.id}" placeholder="Write comment...">
<button onclick="sendComment('${doc.id}')">Send</button>
</div>

</div>
`;

feed.appendChild(div);

// LOAD COMMENTS
db.collection('posts').doc(doc.id).collection('comments')
.onSnapshot(cs=>{
let box=document.getElementById(`comments-${doc.id}`);
box.innerHTML='';

cs.forEach(c=>{
let cm=c.data();
let p=document.createElement('div');
p.className='comment';
p.innerText=cm.text;
box.appendChild(p);
});
});

});
});

// LIKE
function like(id,current){
db.collection('posts').doc(id).update({
likes: current+1
});
}

// COMMENT
function sendComment(id){
let input=document.getElementById(`c-${id}`);
let text=input.value;

if(text==='') return;

db.collection('posts').doc(id)
.collection('comments')
.add({text});

input.value='';
}

// MUSIC
let music=document.getElementById('music');
let playing=false;

function toggleMusic(){
playing ? music.pause() : music.play();
playing=!playing;
}