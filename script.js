/*=========================================
        TUẦN KHÔNG Ỷ LẠI
        SCRIPT.JS
        PART 3A
=========================================*/

/* ========= MENU ========= */

const pages = document.querySelectorAll(".page");

const menuButtons = document.querySelectorAll(".menu-btn");

menuButtons.forEach(button=>{

    button.onclick=()=>{

        menuButtons.forEach(b=>b.classList.remove("active"));

        button.classList.add("active");

        pages.forEach(page=>page.classList.remove("active-page"));

        document
            .getElementById(button.dataset.page)
            .classList.add("active-page");

    };

});

/* ========= CHALLENGE DATA ========= */

const challengeData={

2:{

title:"Tự sắp xếp góc học tập",

goal:"Tạo không gian học tập gọn gàng để tăng khả năng tập trung.",

tip:"Đặt hẹn giờ 10 phút và bắt đầu từ một góc nhỏ.",

steps:[

"Quan sát góc học tập.",

"Loại bỏ đồ vật không cần thiết.",

"Sắp xếp sách theo môn học.",

"Đặt đồ dùng đúng vị trí.",

"Kiểm tra lại và lau sạch bàn."

]

},

3:{

title:"Tự lập kế hoạch học",

goal:"Rèn luyện khả năng chủ động quản lý việc học.",

tip:"Ưu tiên hoàn thành việc quan trọng trước.",

steps:[

"Liệt kê việc cần làm.",

"Ước lượng thời gian.",

"Chia thành từng khoảng nhỏ.",

"Nghỉ giải lao hợp lý.",

"Đánh giá cuối ngày."

]

},

4:{

title:"Tự giải quyết một vấn đề nhỏ",

goal:"Tăng khả năng tự tìm giải pháp trước khi nhờ người khác.",

tip:"Hãy dành ít nhất 5 phút tự suy nghĩ trước.",

steps:[

"Xác định vấn đề.",

"Viết các cách giải.",

"Chọn giải pháp phù hợp.",

"Thử thực hiện.",

"Đánh giá kết quả."

]

},

5:{

title:"Tự đưa ra quyết định",

goal:"Luyện sự tự tin khi đưa ra lựa chọn.",

tip:"Không cần lựa chọn hoàn hảo, chỉ cần hợp lý.",

steps:[

"Liệt kê các lựa chọn.",

"So sánh ưu và nhược điểm.",

"Chọn phương án.",

"Thực hiện.",

"Rút kinh nghiệm."

]

},

6:{

title:"Tự làm việc nhóm",

goal:"Chủ động nhận nhiệm vụ mà không chờ giao việc.",

tip:"Hãy xung phong một việc nhỏ đầu tiên.",

steps:[

"Quan sát công việc.",

"Nhận nhiệm vụ.",

"Hoàn thành đúng hạn.",

"Hỗ trợ thành viên khác.",

"Đánh giá bản thân."

]

},

7:{

title:"Tự quản lý thời gian",

goal:"Sử dụng thời gian hiệu quả hơn.",

tip:"Áp dụng phương pháp Pomodoro 25 phút.",

steps:[

"Lập thời gian biểu.",

"Ưu tiên việc quan trọng.",

"Hạn chế điện thoại.",

"Nghỉ giải lao.",

"Kiểm tra tiến độ."

]

},

8:{

title:"Tự đánh giá bản thân",

goal:"Nhìn lại sự tiến bộ sau một tuần.",

tip:"Đừng chỉ nhìn lỗi, hãy ghi nhận cả điểm mạnh.",

steps:[

"Nhìn lại tuần.",

"Viết điều đã làm tốt.",

"Viết điều cần cải thiện.",

"Đặt mục tiêu mới.",

"Tự khen bản thân."

]

}

};

/* ========= LOCAL STORAGE ========= */

let progress = JSON.parse(

localStorage.getItem("weekProgress")

)||{

completed:{},

point:0,

xp:0,

journal:[]

};

/* ========= LOAD ========= */

/*=========================================
        PART 3B
        COMPLETE CHALLENGE
=========================================*/

const finishButton=document.getElementById("finishChallenge");

const completeCheck=document.getElementById("completeToday");

const score=document.getElementById("score");

const xpFill=document.getElementById("xpFill");

const xpValue=document.getElementById("xpValue");

const level=document.getElementById("level");

const toast=document.getElementById("toast");

/* ===== LEVEL ===== */

function getLevel(xp){

    if(xp<100) return "🌱 Người mới";

    if(xp<250) return "🌿 Chủ động";

    if(xp<450) return "🌼 Tiến bộ";

    if(xp<700) return "🌳 Tự lập";

    return "👑 Chuyên gia";

}

/* ===== SAVE ===== */

function saveData(){

    localStorage.setItem(

        "weekProgress",

        JSON.stringify(progress)

    );

}

/* ===== TOAST ===== */

function showToast(text){

    toast.innerText=text;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

}

/* ===== COMPLETE ===== */

finishButton.onclick=()=>{

    if(!completeCheck.checked){

        showToast("⚠️ Hãy xác nhận đã hoàn thành thử thách.");

        return;

    }

    const today=new Date().getDay();

    const map={

        1:2,

        2:3,

        3:4,

        4:5,

        5:6,

        6:7,

        0:8

    };

    const id=map[today];

    if(progress.completed[id]){

        showToast("🌟 Thử thách hôm nay đã hoàn thành.");

        return;

    }

    progress.completed[id]=true;

    progress.point+=10;

    progress.xp+=20;

    saveData();

    updateDashboard();

    updateStatistics();

    score.innerText=progress.point;

    xpFill.style.width=Math.min(progress.xp,100)+"%";

    xpValue.innerText=

        Math.min(progress.xp,100)

        +" / 100";

    level.innerText=getLevel(progress.xp);

    showToast("🎉 Hoàn thành thử thách!");

    if(typeof confetti==="function"){

        confetti({

            particleCount:180,

            spread:90,

            origin:{y:.6}

        });

    }

};

/*=========================================
        PART 3C
        DASHBOARD
=========================================*/

/* ===== TODAY ===== */

const todayTitle=document.getElementById("todayTitle");

const todayDescription=document.getElementById("todayDescription");

const challengeTitle=document.getElementById("challengeTitle");

const challengeGoal=document.getElementById("challengeGoal");

const tipText=document.getElementById("tipText");

const guideContainer=document.getElementById("guideContainer");

function loadTodayChallenge(){

    const today=new Date().getDay();

    const map={

        1:2,

        2:3,

        3:4,

        4:5,

        5:6,

        6:7,

        0:8

    };

    const id=map[today];

    loadChallenge(id);

}

/* ===== LOAD CHALLENGE ===== */

function loadChallenge(id){

    const data=challengeData[id];

    if(!data) return;

    todayTitle.innerText=data.title;

    todayDescription.innerText=data.goal;

    challengeTitle.innerText=data.title;

    challengeGoal.innerText=data.goal;

    tipText.innerText=data.tip;

    guideContainer.innerHTML="";

    data.steps.forEach((step,index)=>{

        guideContainer.innerHTML+=`

        <div class="guide-step">

            <div class="guide-number">

                ${index+1}

            </div>

            <div>

                <h3>

                    Bước ${index+1}

                </h3>

                <p>

                    ${step}

                </p>

            </div>

        </div>

        `;

    });

}

/* ===== CHANGE DAY ===== */

document.querySelectorAll(".challenge-day").forEach(btn=>{

    btn.onclick=()=>{

        document

        .querySelectorAll(".challenge-day")

        .forEach(b=>b.classList.remove("active-day"));

        btn.classList.add("active-day");

        loadChallenge(btn.dataset.day);

    };

});

/* ===== GO BUTTON ===== */

document

.getElementById("goChallenge")

.onclick=()=>{

    pages.forEach(p=>p.classList.remove("active-page"));

    document

    .getElementById("challenge")

    .classList.add("active-page");

    menuButtons.forEach(b=>b.classList.remove("active"));

    document

    .querySelector('[data-page="challenge"]')

    .classList.add("active");

};

/* ===== DASHBOARD ===== */

function updateDashboard(){

    score.innerText=progress.point;

    const xp=Math.min(progress.xp,100);

    xpFill.style.width=xp+"%";

    xpValue.innerText=xp+" / 100";

    level.innerText=getLevel(progress.xp);

    const complete=Object.keys(

        progress.completed

    ).length;

    document.getElementById(

        "completeCount"

    ).innerText=complete;

    document.getElementById(

        "journalCount"

    ).innerText=progress.journal.length;

    document.getElementById(

        "badgeCount"

    ).innerText=Math.floor(complete/2);

    document.getElementById(

        "streak"

    ).innerText=complete;

    const percent=Math.round(

        complete/7*100

    );

    document.getElementById(

        "weekPercent"

    ).innerText=percent+"%";

    const circle=document.getElementById(

        "weekProgressCircle"

    );

    const circumference=565;

    circle.style.strokeDashoffset=

        circumference-

        circumference*(percent/100);

    const ids={

        2:"d2",

        3:"d3",

        4:"d4",

        5:"d5",

        6:"d6",

        7:"d7",

        8:"cn"

    };

    for(let key in ids){

        const item=document.getElementById(ids[key]);

        if(progress.completed[key]){

            item.innerHTML="✅";

        }else{

            item.innerHTML="⏳";

        }

    }

}
/*=========================================
        PART 3D
        JOURNAL SYSTEM
=========================================*/

const journalTitle=document.getElementById("journalTitle");

const journalContent=document.getElementById("journalContent");

const journalRate=document.getElementById("journalRate");

const rateNumber=document.getElementById("rateNumber");

const saveJournal=document.getElementById("saveJournal");

const journalList=document.getElementById("journalList");

const searchJournal=document.getElementById("searchJournal");

let selectedMood="😊";

/* ========= MOOD ========= */

document.querySelectorAll(".mood-btn").forEach(btn=>{

    btn.onclick=()=>{

        document.querySelectorAll(".mood-btn")
        .forEach(b=>b.style.transform="scale(1)");

        btn.style.transform="scale(1.15)";

        selectedMood=btn.innerText;

    };

});

/* ========= RATE ========= */

journalRate.oninput=()=>{

    rateNumber.innerText=journalRate.value+"%";

};

/* ========= SAVE ========= */

saveJournal.onclick=()=>{

    if(

        journalTitle.value.trim()==="" ||

        journalContent.value.trim()===""

    ){

        showToast("⚠️ Hãy nhập đầy đủ nhật ký.");

        return;

    }

    progress.journal.unshift({

        title:journalTitle.value,

        content:journalContent.value,

        mood:selectedMood,

        rate:journalRate.value,

        date:new Date().toLocaleDateString("vi-VN")

    });

    saveData();

    renderJournal();

    updateDashboard();

    journalTitle.value="";

    journalContent.value="";

    journalRate.value=80;

    rateNumber.innerText="80%";

    showToast("📖 Đã lưu nhật ký.");

};

/* ========= RENDER ========= */

function renderJournal(keyword=""){

    journalList.innerHTML="";

    progress.journal

    .filter(item=>

        item.title

        .toLowerCase()

        .includes(keyword.toLowerCase())

    )

    .forEach((item,index)=>{

        journalList.innerHTML+=`

        <div class="journal-item">

            <div class="journal-date">

                ${item.date}

            </div>

            <div class="journal-info">

                <h3>

                    ${item.mood} ${item.title}

                </h3>

                <p>

                    ${item.content}

                </p>

                <small>

                    Hoàn thành: ${item.rate}%

                </small>

            </div>

            <div class="journal-action">

                <button onclick="editJournal(${index})">

                    ✏️

                </button>

                <button onclick="deleteJournal(${index})">

                    🗑️

                </button>

            </div>

        </div>

        `;

    });

}

/* ========= DELETE ========= */

function deleteJournal(index){

    if(!confirm("Xóa nhật ký này?")) return;

    progress.journal.splice(index,1);

    saveData();

    renderJournal();

    updateDashboard();

    showToast("🗑️ Đã xóa.");

}

/* ========= EDIT ========= */

function editJournal(index){

    const item=progress.journal[index];

    journalTitle.value=item.title;

    journalContent.value=item.content;

    journalRate.value=item.rate;

    rateNumber.innerText=item.rate+"%";

    selectedMood=item.mood;

    progress.journal.splice(index,1);

    saveData();

    renderJournal();

    showToast("✏️ Chỉnh sửa nhật ký rồi nhấn Lưu.");

}

/* ========= SEARCH ========= */

searchJournal.oninput=()=>{

    renderJournal(searchJournal.value);

};

/* ========= FIRST LOAD ========= */

renderJournal();
/*=========================================
        PART 3E
        STATISTICS
=========================================*/

let weekChart=null;

/* ========= CHART ========= */

function updateStatistics(){

    const completed=Object.keys(progress.completed).length;

    const percent=Math.round(completed/7*100);

    document.getElementById("totalPoint").innerText=progress.point;

    document.getElementById("currentStreak").innerText=completed;

    document.getElementById("finishRate").innerText=percent+"%";

    document.getElementById("badgeNumber").innerText=getBadgeCount(completed);

    updateBars();

    updateBadges(completed);

    createChart();

}

/* ========= BAR ========= */

function updateBars(){

    for(let i=2;i<=8;i++){

        const bar=document.getElementById("bar"+i);

        if(!bar) continue;

        if(progress.completed[i]){

            bar.style.width="100%";

        }else{

            bar.style.width="20%";

        }

    }

}

/* ========= BADGE ========= */

function getBadgeCount(done){

    if(done===7) return 4;

    if(done>=5) return 3;

    if(done>=3) return 2;

    if(done>=1) return 1;

    return 0;

}

function updateBadges(done){

    const badges=document.querySelectorAll(".badge-item");

    badges.forEach((badge,index)=>{

        if(index<getBadgeCount(done)){

            badge.style.opacity="1";

            badge.style.filter="none";

        }else{

            badge.style.opacity=".35";

            badge.style.filter="grayscale(100%)";

        }

    });

}

/* ========= CHART ========= */

function createChart(){

    const canvas=document.getElementById("weekChart");

    if(!canvas) return;

    if(weekChart){

        weekChart.destroy();

    }

    const data=[];

    for(let i=2;i<=8;i++){

        data.push(progress.completed[i]?1:0);

    }

    weekChart=new Chart(canvas,{

        type:"bar",

        data:{

            labels:[

                "T2",

                "T3",

                "T4",

                "T5",

                "T6",

                "T7",

                "CN"

            ],

            datasets:[{

                label:"Hoàn thành",

                data:data,

                borderRadius:12,

                backgroundColor:[

                    "#B8A8FF",

                    "#A9D8FF",

                    "#B7F0CF",

                    "#FFE2A8",

                    "#FFD4E8",

                    "#C7E7FF",

                    "#D6C7FF"

                ]

            }]

        },

        options:{

            responsive:true,

            plugins:{

                legend:{

                    display:false

                }

            },

            scales:{

                y:{

                    beginAtZero:true,

                    max:1,

                    ticks:{

                        stepSize:1,

                        callback:function(value){

                            return value===1?"✔":"";

                        }

                    }

                }

            }

        }

    });

}

/* ========= AUTO UPDATE ========= */

updateStatistics();
/*=========================================
        PART 3F
        SETTINGS
=========================================*/

/* ========= USER NAME ========= */

const userName = document.getElementById("userName");

const weeklyGoal = document.getElementById("weeklyGoal");

const headerTitle = document.querySelector("header h1");

function loadProfile(){

    userName.value = localStorage.getItem("userName") || "";

    weeklyGoal.value = localStorage.getItem("weeklyGoal") || "";

    if(userName.value.trim() !== ""){

        headerTitle.innerText = "Xin chào, " + userName.value + " 👋";

    }

}

userName.oninput = ()=>{

    localStorage.setItem("userName",userName.value);

    if(userName.value.trim()===""){

        headerTitle.innerText="Xin chào 👋";

    }else{

        headerTitle.innerText="Xin chào, "+userName.value+" 👋";

    }

};

weeklyGoal.oninput=()=>{

    localStorage.setItem(

        "weeklyGoal",

        weeklyGoal.value

    );

};

/* ========= DARK MODE ========= */

const darkMode=document.getElementById("darkMode");

if(localStorage.getItem("darkMode")==="true"){

    darkMode.checked=true;

    document.body.classList.add("dark");

}

darkMode.onchange=()=>{

    document.body.classList.toggle(

        "dark"

    );

    localStorage.setItem(

        "darkMode",

        darkMode.checked

    );

};


/* ========= EXPORT ========= */

document.getElementById("exportData").onclick=()=>{

    const blob=new Blob(

        [

            JSON.stringify(progress,null,2)

        ],

        {

            type:"application/json"

        }

    );

    const link=document.createElement("a");

    link.href=URL.createObjectURL(blob);

    link.download="week-progress.json";

    link.click();

    showToast("📤 Đã xuất dữ liệu.");

};

/* ========= IMPORT ========= */

document.getElementById("importData").onclick=()=>{

    const input=document.createElement("input");

    input.type="file";

    input.accept=".json";

    input.onchange=(e)=>{

        const file=e.target.files[0];

        const reader=new FileReader();

        reader.onload=()=>{

            progress=JSON.parse(reader.result);

            saveData();

            renderJournal();

            updateDashboard();

            updateStatistics();

            loadTodayChallenge();

            showToast("📥 Đã nhập dữ liệu.");

        };

        reader.readAsText(file);

    };

    input.click();

};

/* ========= RESET ========= */

document.getElementById("resetData").onclick=()=>{

    if(

        confirm(

            "Bạn chắc chắn muốn xóa toàn bộ dữ liệu?"

        )

    ){

        localStorage.removeItem("weekProgress");

        location.reload();

    }

};

/* ========= LOAD PROFILE ========= */

loadProfile();

/* ========= START ========= */

updateDashboard();

updateStatistics();

renderJournal();

loadTodayChallenge();

showToast("🌱 Chào mừng bạn quay trở lại!");