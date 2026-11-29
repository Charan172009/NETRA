//==========================
//clock
//===========================

function updateClock()
{
    const clock = document.getElementById("clock");
     
    if(clock)
    {
        clock.textContent = new Date().toLocaleTimeString();

    }
}

updateClock();
setInterval(updateClock, 1000);

//==========================
// ROVER DATA 
//===========================

const rovers = [
    {id:"R-01", zone:"Library", status:"Online", battery:92, temparature:34 },
    {id:"R-02", zone:"FED block", status:"Online", battery:90, temparature:34 },
    {id:"R-03", zone:"R&D block", status:"Online", battery:82, temparature:34 },
    {id:"R-04", zone:"Finearts", status:"Online", battery:79, temparature:33},
    {id:"R-05", zone:"S-block", status:"Online", battery:86, temparature:30 },
    {id:"R-06", zone:"Mechanical", status:"Online", battery:98, temparature:32 }
];

//==========================
// Change  Online count
//===========================

const Onlinecount = document.getElementById("online-count");
Onlinecount.textContent = rovers.length +  "/" + rovers.length;