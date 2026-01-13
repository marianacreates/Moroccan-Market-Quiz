function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6kRi4WQDrFs":
        Script1();
        break;
      case "5ubilIrDNnr":
        Script2();
        break;
      case "5l6hlm9PPwG":
        Script3();
        break;
      case "662PyVa3Bzz":
        Script4();
        break;
      case "5fDoE7kd6fo":
        Script5();
        break;
      case "6R6HVCk7CIm":
        Script6();
        break;
      case "5hRKReZMTQG":
        Script7();
        break;
      case "6KV8OvEx1Rw":
        Script8();
        break;
      case "6YYOwvyYLVm":
        Script9();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  player.once(() => {
const target = object('6JrOcJanPFS');
const duration = 750;
const easing = 'ease-out';
const id = '6OUJmDWo2ra';
const growAmount = 0.2;
const delay = 1000;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

};
