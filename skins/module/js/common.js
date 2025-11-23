/* 메인 게시판 또는 배너설정 팝업창 */
function OpenMainSet(w_url,w_width,w_height,w){
	var option = "alwaysRaised,toolbar=0,status=0,menubar=0";
	
	var w_left = (screen.width)?(screen.width-w_width)/2:100;
	var w_top = (screen.height)?(screen.height-w_height)/2:100;
	
	//width 와 height 가 있을때만 화면의 가운데에 표시한다
	if (w_width) option = option + ",width=" + w_width + ",left=" + w_left;
	if (w_height) option = option + ",height=" + w_height + ",top=" + w_top;

	SITE_ID = $('#JquerySiteID').val();
	if(SITE_ID != undefined && SITE_ID){
		w_url += '&GET_ID='+SITE_ID;
	}

	var new_window = window.open(w_url,w,option,"");
	new_window.focus();
}

/* 새창을 화면 가운데 띠움 */
function openCenterWin(w_url,w_title,w_width,w_height,w_resizable,w_scrollbars)
{
	var option = "alwaysRaised,toolbar=0,status=0,menubar=0";
	
	var w_left = (screen.width)?(screen.width-w_width)/2:100;
	var w_top = (screen.height)?(screen.height-w_height)/2:100;
	
	//width 와 height 가 있을때만 화면의 가운데에 표시한다
	if (w_width) option = option + ",width=" + w_width + ",left=" + w_left;
	if (w_height) option = option + ",height=" + w_height + ",top=" + w_top;
	//창크기 조절가능과 스크롤바 표시는 기본적으로 보이지 않으며, 지정할때만 보인다
	if (w_resizable == true) option = option + ",resizable=yes";
	if (w_scrollbars == true) option = option + ",scrollbars=yes";

	var new_instance = window.open(w_url,w_title,option,"");
	new_instance.focus();
}

function isObject(form_element_name)
{
	val = typeof(form_element_name);

	if( val == "undefined")
		return false;
	else
		return true;
}

//알파벳 체크 함수
function isAlpha(form_element_name, msg)
{
	var alpha ='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
	var num='0123456789';
	var alphanum=alpha + num;
	var t = form_element_name.value;

	for (i=0; i<t.length; i++){
			if (alphanum.indexOf(t.substring(i,i+1))<0) {
				alert(msg);
				form_element_name.focus();
				return false;
			}
	}

	return true;
}

//basic function : 
/*
function isFrmEmpty(form_element_name, msg)
{
	if(form_element_name.value == ""){
		alert(msg);
		form_element_name.focus();
		return true;
	}
	else
		return false;
}
*/
function isFrmEmpty(form_element_name, msg)
{
	chkTxt = form_element_name.value.replace(/\s/gi, ''); // 모든 공백을 제거

	if(chkTxt == ""){
		alert(msg);
		form_element_name.focus();
		return true;
	}
	else
		return false;
}

function isFrmEmptyModal(form_element_name, msg)
{
	chkTxt = form_element_name.value.replace(/\s/gi, ''); // 모든 공백을 제거
	if(chkTxt == ""){
		document.getElementById("alertTxt").innerText = msg;
		$(".GblNotice_open").click();
		form_element_name.focus();
		return true;
	}
	else
		return false;
}

//basic function : 
function isFrmSelect(form_element_name, msg)
{
	if(form_element_name.selectedIndex == 0){
		alert(msg);
		form_element_name.focus();
		return true;
	}
	else
		return false;
}

//basic function : 
function isNumber(form_element_name, msg)
{
	if(isFrmEmpty(form_element_name, msg))
		return false;
	else {
		if(!isNaN(form_element_name.value))
			return true;
		else {
			alert(msg);
			form_element_name.focus();
			return false;
		}
	}
}

//basic function :
function isSame(form_element_name1, form_element_name2, msg)
{
	if(form_element_name1.value == form_element_name2.value)
		return true;
	else {
		alert(msg);
		form_element_name1.focus();
		return false;
	}
}

function isCheck(form_element, msg){
	var is_checked = false;
	for(i=0; i<form_element.length; i++){
		if(form_element[i].checked){
			is_checked = true;
			break;
		}
	}

	if(is_checked){
		return true;
	}
	else {
		alert(msg);
		form_element[0].focus();
		return false;
	}
}

function isOneCheck(form_element, msg){
	if(form_element.checked){
		return true;
	}
	else {
		alert(msg);
		form_element.focus();
		return false;
	}
}

function isCheckModal(form_element, msg){
	var is_checked = false;
	for(i=0; i<form_element.length; i++){
		if(form_element[i].checked){
			is_checked = true;
			break;
		}
	}

	if(is_checked){
		return true;
	}
	else {
		document.getElementById("alertTxt").innerText = msg;
		$(".GblNotice_open").click();
		return false;
	}
}


function isOneCheckModal(form_element, msg){
	if(form_element.checked){
		return true;
	}else{
		document.getElementById("alertTxt").innerText = msg;
		$(".GblNotice_open").click();
		return false;
	}
}

function isCheckBox(form_element, msg){
    chk = document.getElementsByName(form_element);
	isChk = false;

    for(i=0; i<chk.length; i++){
		if(chk[i].checked){
			isChk = true;
			break;
		}
    }

	if(isChk){
		return true;
	}else{
		alert(msg);
		chk[0].focus();
		return false;
	}
}

//extend function :
function isNumber3(form_element_num1, form_element_num2, form_element_num3, msg)
{
	if(!isNumber(form_element_num1, msg))	return false;
	if(!isNumber(form_element_num2, msg))	return false;
	if(!isNumber(form_element_num3, msg))	return false;

	return true;
}

function isMultiCheck(form_name, form_element, msg){
	var box = eval("document."+form_name+".elements['"+form_element+"']");
	if(box.length>1){
		is_checked = false;
		for(i=0; i<box.length; i++){
			if(box[i].checked==true){
				is_checked = true;
				break;
			}
		}

		if(!is_checked){
			alert(msg);
			return false;
		}
	}

	return true;
}

function isArray(form_name, form_element){
	var form_element2 = eval("document."+form_name+".elements['"+form_element+"']");
	if(form_element2.length>1)
		return true;
	else
		return false;
}

//extend function :
function isJumin(form_element_jumin1, form_element_jumin2)
{
	if(!isNumber(form_element_jumin1, "주민등록 번호를 숫자로 입력해 주세요"))	return false;
	if(!isNumber(form_element_jumin2, "주민등록 번호를 숫자로 입력해 주세요"))	return false;
	
	if(!checkJumin(form_element_jumin1, form_element_jumin2)){
		alert("주민등록번호가 일치하지 않습니다.");
		form_element_jumin1.focus();
		return false;
	}

	return true;
}

function getChkLen(form_element)
{
	var cnt; 
	var vartype = typeof(form_element.length);

	if(vartype=="undefined")
		 cnt = 1;
	else
		cnt = form_element.length;
	
	return cnt;
}

function getChkCnt(form_name, element_name)
{
	var chklen = 0;
	var form_element;

	form_element = eval("document."+form_name+"."+element_name);
	var cnt = getChkLen(form_element);

	if(cnt==1){
		if(form_element.checked==true)
			chklen = 1;
		else
			chklen = 0;
	}
	else{
		for(i=0; i<cnt; i++){
			form_element = eval("document."+form_name+"."+element_name+"["+i+"]");
			if(form_element.checked==true)
				chklen += 1;
		}
	}

	return chklen;
}

function selectAll(form_name, element_name)
{
	var form_element = eval("document."+form_name+"."+element_name);
	var len = getChkLen(form_element);

	if(len<=1){
		var chkbox = eval("document."+form_name+"."+element_name);
		if(chkbox.checked==false)
			chkbox.checked = true;
		else
			chkbox.checked = false;
	}
	else {
		var chkbox0 = eval("document."+form_name+"."+element_name+"[0].checked");

		for(i=0; i<len; i++){
			var chkbox = eval("document."+form_name+"."+element_name+"["+i+"]");
			
			if(chkbox0==true)
				chkbox.checked = true;
			else
				chkbox.checked = false;
		}
	}
}

function selectAll2(root_check, form_name, element_name)
{
	var form_element = eval("document.all('"+form_name+"')."+element_name);

	var len = getChkLen(form_element);

	if(len<=1){
		var chkbox = eval("document.all('"+form_name+"')."+element_name);
		if(root_check.checked==false)
			chkbox.checked = false;
		else
			chkbox.checked = true;
	}
	else {
		for(i=0; i<len; i++){
			var chkbox = eval("document.all('"+form_name+"')."+element_name+"["+i+"]");
			
			if(root_check.checked==true)
				chkbox.checked = true;
			else
				chkbox.checked = false;
		}
	}
}

//모든 checkbox선택
function allcheck(sel){ 
	var f = document.FRM; 
    var getobj = document.getElementsByTagName("input"); 
    for(var i=0; i<getobj.length; i++){ 
        if(getobj[i].type.toLowerCase() == "checkbox"){ 
            getobj[i].checked = sel; 
        }
    } 
} 

function pageing(fname,rs){
	form = document[fname];
	form.type.value = '';
	form.record_start.value = rs;
	form.target = '';
	form.submit();
}

function search()

{
	var form = document.FRM;
/*
	if(isObject(form.scolumn)){
		if(isFrmEmpty(form.scolumn, "검색할 분류를 선택해 주십시오"))	return;
	}
*/
	form.submit();
}

function searchM(form)
{
	form.action = "/module/common/requestMult.php";
	form.submit();
}

function getCookie( name )
{
	var nameOfCookie = name + "=";
	var x = 0;
	while ( x <= document.cookie.length )
	{
		var y = (x+nameOfCookie.length);
		if ( document.cookie.substring( x, y ) == nameOfCookie ) {
			if ( (endOfCookie=document.cookie.indexOf( ";", y )) == -1 )
				endOfCookie = document.cookie.length;
			return unescape( document.cookie.substring( y, endOfCookie ) );
		}
		x = document.cookie.indexOf( " ", x ) + 1;
		if ( x == 0 )
			break;
	}
	return "";
}

function setCookie( name, value, expiredays )
{
	var todayDate = new Date();
	todayDate.setDate( todayDate.getDate() + expiredays );
	document.cookie = name + "=" + escape( value ) + "; path=/; expires=" + todayDate.toGMTString() + ";"
}

function format_number(num) { 
	if (num < 0) { num *= -1; var minus = true} 
	else var minus = false 

	var dotPos = (num+"").split(".") 
	var dotU = dotPos[0] 
	var dotD = dotPos[1] 
	var commaFlag = dotU.length%3 

	if(commaFlag) { 
	var out = dotU.substring(0, commaFlag) 
	if (dotU.length > 3) out += "," 
	} 
	else var out = "" 

	for (var i=commaFlag; i < dotU.length; i+=3) { 
	out += dotU.substring(i, i+3) 
	if( i < dotU.length-3) out += "," 
	} 

	if(minus) out = "-" + out 
	if(dotD) return out + "." + dotD 
	else return out 
} 




function AutoAddr(key){
	url	= "/skins/member/PostChoice.php?key="+key;
	window.open(url,"AutoAddr","toolbar=no,menubar=no,scrollbars=1,resizable=no,width=340,height=350");
}



function flash(c,d,e) {
 var flash_tag = "";
 flash_tag = '<OBJECT classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" ';
 flash_tag +='codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,29,0" ';
 flash_tag +='WIDTH="'+c+'" HEIGHT="'+d+'" >';
 flash_tag +='<param name="wmode" value="transparent">'; 
 //이부분은 플래쉬 배경을 투명으로 설정하는 부분으로 필요없다면 삭제해도 무방함
 flash_tag +='<param name="movie" value="'+e+'">';
 flash_tag +='<param name="quality" value="high">';
 flash_tag +='<embed src="'+e+'" quality="high" wmode="transparent" pluginspage="http://www.macromedia.com/go/getflashplayer" ';
 flash_tag +='type="application/x-shockwave-flash"  WIDTH="'+c+'" HEIGHT="'+d+'"></embed></object>'
 document.write(flash_tag);
}


function site_fav(url,txt){
	window.external.AddFavorite(url,txt);
}


function re_id_form(){
	form = document.frm_reply;
	re_user.innerHTML="<input type='text' name='re_name' style='width:90px;height:21px;' value=''>";
	form.re_name.focus();
	form.re_name.focus();
}

 function re_pwd_form(){
  re_pwd.innerHTML="<input type='password' name='re_pwd' style='width:90px;height:21px;' value=''>";

  document.frm_reply.re_pwd.focus();
  document.frm_reply.re_pwd.focus();
 }

function pwd_popup(mod,type,idx,table){
	var w = 268;
	var h = 152;
	var left = (screen.width) ? (screen.width-w)/2 : 0;
    var top = (screen.height) ? (screen.height-h)/2 : 0;
	window.open("/board/pwd_popup.php","pwd","width="+w+", height="+h+", left="+left+", top="+top+", scrollbars=no");

	if(mod=='1'){		
		document.frm_view.type.value = type;
		document.frm_view.target = "pwd";
		document.frm_view.action = '/board/pwd_popup.php?mod='+mod;
		document.frm_view.submit();
	}else{
		document.frm_reply.idx.value = idx;
		document.frm_reply.target = "pwd";
		document.frm_reply.action = '/mboardodule/pwd_popup.php?mod='+mod;
		document.frm_reply.submit();
	}
}





function All_chk(a_name,e_name){
	var all = document.getElementsByName(a_name); 
    var f = document.getElementsByName(e_name); 

	isCheck = all[0].checked;

   
    for(var i = 0; i < f.length; i++){ 
		f[i].checked = isCheck; 
    } 
}

function All_chk_btn(a_name,e_name){
	var all = document.getElementsByName(a_name); 
    var f = document.getElementsByName(e_name); 

	isCheck = all[0].checked;

	if(isCheck){
		all[0].checked = false;
		isCheck = false;
	}else{
		all[0].checked = true;
		isCheck = true;
	}

   
    for(var i = 0; i < f.length; i++){ 
		f[i].checked = isCheck; 
    } 
}


function imgResize(img){ 
  img1= new Image(); 
  img1.src=(img); 
  imgControll(img); 
} 

function imgControll(img){ 
  if((img1.width!=0)&&(img1.height!=0)){ 
    viewImage(img); 
  } 
  else{ 
    controller="imgControll('"+img+"')"; 
    intervalID=setTimeout(controller,20); 
  } 
} 






var isNN = (navigator.appName.indexOf("Netscape")!=-1);
function autoTab(input,len, e){
var keyCode = (isNN) ? e.which : e.keyCode; 
var filter = (isNN) ? [0,8,9] : [0,8,9,16,17,18,37,38,39,40,46];
if(input.value.length >= len && !containsElement(filter,keyCode)) {
input.value = input.value.slice(0, len);
input.form[(getIndex(input)+1) % input.form.length].focus();
}
function containsElement(arr, ele) {
var found = false, index = 0;
while(!found && index < arr.length)
if(arr[index] == ele)
found = true;
else
index++;
return found;
}
function getIndex(input) {
var index = -1, i = 0, found = false;
while (i < input.form.length && index == -1)
if (input.form[i] == input)index = i;
else i++;
return index;
}
return true;
}





//숫자를 한글로 변환해주기
function number_han(numstr) {
 if (numstr == 0) return '';
 var phonemic = ['','일','이','삼','사','오','육','칠','팔','구'];
 var unit = ['','','십','백','천','만','십만','백만','천만','억','십억','백억','천억','조','십조','백조'];

 var ret = '';
 var part = new Array();
 for (var x=0; x<String(numstr).length; x++) part[x] = String(numstr).substring(x,x+1);
 for (var i=0, cnt = String(numstr).length; cnt > 0; --cnt,++i) {
  p = phonemic[part[i]];
  p+= (p) ? (cnt>4 && phonemic[part[i+1]]) ? unit[cnt].substring(0,1) : unit[cnt] : '';
  ret+= p;
 }

 return ret+" 원";
}



function number_format(numstr){
	var numstr = String(numstr);
	var re0 = /(\d+)(\d{3})($|\..*)/;
	if(re0.test(numstr))
		return numstr.replace(re0,function(str,p1,p2,p3){ return number_format(p1) + "," + p2 + p3;});
	else
		return numstr;
}


function number_format_reset(numstr){
	var price = numstr; // 넘어온 값을 변수에 할당
	var len = numstr.length;  // 넘어온값의 길이를 구함
	for(i=0;i<len;i++){
		price = price.replace(",","");
	}

	return price;  
}


function onlyNumber(){
	var key = event.keyCode;
	
    if((key >= 48 && key <= 57)){
		event.returnValue=true;
	}else{
		alert("숫자만 입력 가능합니다");
		event.returnValue=false;
	}
}



function onManual(num,x,y){

	/*모든 레이어 숨기기*/
	Mimg = document.getElementsByName("Mimg[]");
	Mimg_len = Mimg.length;

	for(i=1; i<=Mimg_len; i++){
		if(num != i){
			chk_table = document.getElementById("Manual"+i);
			chk_table.style.display = 'none';
		}
	}



	/*클릭 위치 확인*/
	tempX = event.clientX + document.body.scrollLeft;
    tempY = event.clientY + document.body.scrollTop;


	modX = x.substring(0,1);	//x값 설정
	posX = x.substring(1,x.length);	//x값 위치

	if(modX=='+')	 var	img_x = tempX + parseInt(posX);
	else	 var	img_x = tempX - parseInt(posX);



	modY = y.substring(0,1);	//y값 설정
	posY = y.substring(1,y.length);	//y값 위치

	if(modY=='+')	 var	img_y = tempY + parseInt(posY);
	else	 var	img_y = tempY - parseInt(posY);





	var	Mtable = document.getElementById("Manual"+num);


	/*토글설정*/
	if(Mtable){
		if(Mtable.style.display == ''){
			Mtable.style.display = 'none';
		}else{
			Mtable.style.display = '';
			Mtable.style.left = img_x;
			Mtable.style.top = img_y;		
		}
	}

}


function calcHeight(FrameName,Target){
//		if(!Target)	scrollTo(0,0)
		var the_height= document.getElementById(FrameName).contentWindow.document.body.scrollHeight; 
		document.getElementById(FrameName).height=the_height;
}


function iFrameHeight(FrameName){
	arg = document.getElementById(FrameName);

	arg.height = 0;
	arg.height = eval(arg.name+".document.body.scrollHeight");
}


function iFrameHeight2(FrameName){
	arg = document.getElementById(FrameName);

//	arg.height = 0;
	arg.height = eval(arg.name+".document.body.scrollHeight");
}

function iFrameHeight3(FrameName){
	scrollTo(0,0)
	arg = document.getElementById(FrameName);

	arg.height = 0;
	arg.height = eval(arg.name+".document.body.scrollHeight");
}

function iFrameHeightFix(FrameName){
	arg = document.getElementById(FrameName);
	arg.height = eval(arg.name+".document.body.scrollHeight");
}

function onImgViewer(x,y,path,img01,img02){

	/*모든 레이어 숨기기*/
	Mimg = document.getElementById("preview_img");
	Mimg.style.display = 'none';



	/*클릭 위치 확인*/
	tempX = event.clientX + document.body.scrollLeft;
    tempY = event.clientY + document.body.scrollTop;


	modX = x.substring(0,1);	//x값 설정
	posX = x.substring(1,x.length);	//x값 위치

	if(modX=='+')	 var	img_x = tempX + parseInt(posX);
	else	 var	img_x = tempX - parseInt(posX);



	modY = y.substring(0,1);	//y값 설정
	posY = y.substring(1,y.length);	//y값 위치

	if(modY=='+')	 var	img_y = tempY + parseInt(posY);
	else	 var	img_y = tempY - parseInt(posY);





	var	Mtable = document.getElementById("preview_img");


	/*토글설정*/
	if(Mtable){
		if(Mtable.style.display == ''){
			Mtable.style.display = 'none';
		}else{
			Mtable.style.display = '';
			Mtable.style.left = img_x;
			Mtable.style.top = img_y;
			document.getElementById("Vimg01").innerHTML = '<img src='+path+img01+'>';

			if(img02)	 document.getElementById("Vimg02").innerHTML = '<img src='+path+img02+'>';
			else	document.getElementById("Vimg02").innerHTML = '';

		}
	}
}


function offImgViewer(num){
	var	Mtable = document.getElementById("preview_img");

	if(Mtable)	Mtable.style.display = "none";
}


function set_auto(site_id)
{

	var form = document.LOG;

	save_userid = getCookie(site_id+"save_userid");
	if(save_userid=="Y"){
		form.isSave.checked = true;
		form.userid.focus();
		form.userid.value = getCookie(site_id+"ck_userid");
		form.pwd.focus();
	}
}

function set_auto2(site_id)
{

	var form = document.LOG2;

	save_userid = getCookie(site_id+"save_userid");
	if(save_userid=="Y"){
		form.isSave.checked = true;
		form.userid.focus();
		form.userid.value = getCookie(site_id+"ck_userid");
		form.pwd.focus();
	}
}


function isFilter01(txt){
	filter ='&';
	chk = false;

	for(i=0; i<txt.length; i++){
		if(filter.indexOf(txt.substring(i,i+1))>=0){
			chk = true;
		}
	}

	return chk;
}

function Skin_Login(){
	form = document.LOG;
	if(isFrmEmpty(form.userid, "아이디를 입력해 주십시오"))	return;
	if(isFrmEmpty(form.pwd, "비밀번호를 입력해 주십시오"))	return;

	site_id = form.site_id.value;


	if(isObject(form.isSave)){
		if(form.isSave.checked==true){
			setCookie(site_id+"save_userid", "Y", 1);
			setCookie(site_id+"ck_userid", form.userid.value, 1);
		}else{
			setCookie(site_id+"save_userid", "", 1);
		}
	}

	form.submit();
}

function Skin_Login_eng(){

	form = document.LOG;
	if(isFrmEmpty(form.userid, "Write ID"))	return;
	if(isFrmEmpty(form.pwd, "Write Password"))	return;

	site_id = form.site_id.value;


	if(isObject(form.isSave)){
		if(form.isSave.checked==true){
			setCookie(site_id+"save_userid", "Y", 1);
			setCookie(site_id+"ck_userid", form.userid.value, 1);
		}else{
			setCookie(site_id+"save_userid", "", 1);
		}
	}

	form.submit();
}

function Skin_Login_Key(){
	if(event.keyCode==13)	Skin_Login();
}

function Skin_Login2(){
	form = document.LOG2;
	if(isFrmEmpty(form.userid, "아이디를 입력해 주십시오"))	return;
	if(isFrmEmpty(form.pwd, "비밀번호를 입력해 주십시오"))	return;

	site_id = form.site_id.value;


	if(isObject(form.isSave)){
		if(form.isSave.checked==true){
			setCookie(site_id+"save_userid", "Y", 1);
			setCookie(site_id+"ck_userid", form.userid.value, 1);
		}else{
			setCookie(site_id+"save_userid", "", 1);
		}
	}

	form.submit();
}

function skin_id_pwd_search(site_id){
	var w = 410;
	var h = 223;
	var left = (screen.width) ? (screen.width-w)/2 : 0;
    var top = (screen.height) ? (screen.height-h)/2 : 0;
	var win = window.open("/skins/member/find.html?site_id="+site_id,"sear","width="+w+", height="+h+", left="+left+", top="+top+", scrollbars=no");
}

function skin_id_pwd_search_eng(site_id){
	var w = 410;
	var h = 223;
	var left = (screen.width) ? (screen.width-w)/2 : 0;
    var top = (screen.height) ? (screen.height-h)/2 : 0;
	var win = window.open("/skins/member/find_eng.html?site_id="+site_id,"sear","width="+w+", height="+h+", left="+left+", top="+top+", scrollbars=no");
}

function SkinMboardLink(list,mcade01,mcade02,mtable_id,uid){
	if(list == '질문과답변형')	location.href = './subpage/sub02.php?mCade01='+mcade01+'&mCade02='+mcade02+'&table_id='+mtable_id+'&uid='+uid+'&auid='+uid;
	else	location.href = './subpage/sub02.php?type=view&mCade01='+mcade01+'&mCade02='+mcade02+'&table_id='+mtable_id+'&uid='+uid;
}

function SkinMboardLinkErr(mcade01,mcade02,mtable_id){
	location.href = './subpage/sub02.php?mCade01='+mcade01+'&mCade02='+mcade02+'&table_id='+mtable_id;
}

function SkinMboardLinkParent(skin,list,mcade01,mcade02,mtable_id,uid){
	if(list == '질문과답변형')	location.href = '/skins/'+skin+'/subpage/sub02.php?mCade01='+mcade01+'&mCade02='+mcade02+'&table_id='+mtable_id+'&uid='+uid+'&auid='+uid;
	else	location.href = '/skins/'+skin+'/subpage/sub02.php?type=view&mCade01='+mcade01+'&mCade02='+mcade02+'&table_id='+mtable_id+'&uid='+uid;
}

function SkinMboardLinkErrParent(skin,mcade01,mcade02,mtable_id){
	location.href = '/skins/'+skin+'/subpage/sub02.php?mCade01='+mcade01+'&mCade02='+mcade02+'&table_id='+mtable_id;
}

function SkinSboardLink(list,mcade01,mcade02,mtable_id,uid){
	if(list == '질문과답변형')	location.href = './sub02.php?mCade01='+mcade01+'&mCade02='+mcade02+'&table_id='+mtable_id+'&uid='+uid+'&auid='+uid;
	else	location.href = './sub02.php?type=view&mCade01='+mcade01+'&mCade02='+mcade02+'&table_id='+mtable_id+'&uid='+uid;
}

function SkinSboardLinkErr(mcade01,mcade02,mtable_id){
	location.href = './subpage/sub02.php?mCade01='+mcade01+'&mCade02='+mcade02+'&table_id='+mtable_id;
}

//스킨>메인>달력>글쓰기
function SkinMboardWriteSchedule(skin,mcade01,mcade02,mtable_id,y,m,d){
	location.href = '/skins/'+skin+'/subpage/sub02.php?type=write&mCade01='+mcade01+'&mCade02='+mcade02+'&table_id='+mtable_id+'&year='+y+'&month='+m+'&day='+d;
}

function roundTable(objID){
	var obj = document.getElementById(objID);
	var Parent, objTmp, Table, TBody, TR, TD;
	var bdcolor, bgcolor, Space;
	var trIDX, tdIDX, MAX;
	var styleWidth, styleHeight;

	// get parent node
	Parent = obj.parentNode;
	objTmp = document.createElement('SPAN');
	Parent.insertBefore(objTmp, obj);
	Parent.removeChild(obj);

	// get attribute
	bdcolor = obj.getAttribute('rborder');
	bgcolor = obj.getAttribute('rbgcolor');
	radius = parseInt(obj.getAttribute('radius'));
	if (radius == null || radius < 1) radius = 1;
	else if (radius > 6) radius = 6;
	
	MAX = radius * 2 + 1;

	/*
	create table {{
	*/
	
	Table = document.createElement('TABLE');
	TBody = document.createElement('TBODY');

	Table.cellSpacing = 0;
	Table.cellPadding = 0;

	for(trIDX=0; trIDX < MAX; trIDX++){
		TR = document.createElement('TR');
		Space = Math.abs(trIDX - parseInt(radius));

		for(tdIDX=0; tdIDX < MAX; tdIDX++){
			TD = document.createElement('TD');			
			styleWidth = '1px'; styleHeight = '1px';

			if(tdIDX == 0 || tdIDX == MAX - 1) styleHeight = null;
			else if(trIDX == 0 || trIDX == MAX - 1) styleWidth = null;
			else if(radius > 2) {
				if(Math.abs(tdIDX - radius) == 1) styleWidth = '2px';
				if(Math.abs(trIDX - radius) == 1) styleHeight = '2px';
			}

			if(styleWidth != null) TD.style.width = styleWidth;
			if(styleHeight != null) TD.style.height = styleHeight;
			
			if(Space == tdIDX || Space == MAX - tdIDX - 1) TD.style.backgroundColor = bdcolor;
			else if(tdIDX > Space && Space < MAX - tdIDX - 1) TD.style.backgroundColor = bgcolor;
			
			if(Space == 0 && tdIDX == radius) TD.appendChild(obj);

			TR.appendChild(TD);
		}
			
		TBody.appendChild(TR);
	}

	/*
	}}
	*/

	Table.appendChild(TBody);

	// insert table and remove original table
	Parent.insertBefore(Table, objTmp);
}





//사용자입력링크페이지
function GoSelfPage(url){
	if(url)	window.open(url);
}




function SwapDivSet(layerName,tot,n) {
    for(var i = 1; i <= tot; i++) {
        obj = document.getElementById(layerName+i);

        if ( n == i ) {
            obj.style.display = "block";

        } else {
            obj.style.display = "none";

        }
    }
}




//플래시에서 특정페이지로 링크걸기
function SetPageName(p,c01,c02,c03){
	form = document.global_frm;
	skin_num = form.skin_num.value;
	form.mCade01.value = c01;
	form.mCade02.value = c02;
	act = '';

	if(p == 'page'){
		act = '/skins/'+skin_num+'/subpage/sub01.php';

	}else if(p == 'board'){
		form.table_id.value = c03;
		act = '/skins/'+skin_num+'/subpage/sub02.php';
	}

	if(act){
		form.action = act;
		form.submit();
	}
}





//관리자페이지 특정페이지로 바로가기
function GoWebmasterMenu(name){

	if(name){
		form = document.frm_global_menu;
		AdminMode = form.AdminMode.value;

		if(AdminMode){
			document.location.href = "/manager/?Direct="+name;
		}else{
			document.location.href = "/webmaster/?Direct="+name;
		}
	}

}


//관리자페이지 메뉴/내용변경 페이지로 바로가기
function GoWebmasterMenuPage(c01,c02){
	form = document.frm_global_menu;
	AdminMode = form.AdminMode.value;

	if(AdminMode){
		document.location.href = "/manager/?Direct=SetMenuPage&cade01="+c01+"&cade02="+c02;
	}else{
		document.location.href = "/webmaster/?Direct=SetMenuPage&cade01="+c01+"&cade02="+c02;
	}

}





function inputFocus(obj,color){
	inputType = obj.type;

	if(inputType == 'text' || inputType == 'password')	h = '20px';
	else	h = obj.style.height;

	obj.style.border = '1px solid #'+color;
	obj.style.height = h;
}

function inputBlur(obj,color){
	obj.style.border='1px solid #'+color;
}
















//현테크용

function HyunTechSwapDivSet01(n,t) {
    for(var i = 1; i <= t; i++) {
        obj = document.getElementById('swapLayer'+i);

        if ( n == i ) {
            obj.style.display = "block";

        } else {
            obj.style.display = "none";

        }
    }
}









function onlyNumberNew(event){
	var key = window.event ? event.keyCode : event.which;
	
	if ((event.shiftKey == false) && ((key  > 47 && key  < 58) || (key  > 95 && key  < 106) || key  == 35 || key  == 36 || key  == 37 || key  == 39 || key  == 8  || key  == 46  || key  == 144  || key  == 9 )){
		return true;
	} else {
		alert('숫자만 입력이 가능합니다');
		return false;
	}
}











function getStringPixelWidth(string_value){

    var ascii_code;

    var string_value_length = string_value.length;

    var character;

    var character_width;

    var character_length;

    var total_width = 0;

    var total_length = 0;

 

    var special_char_size = 6;

    var multibyte_char_size = 12;

    var base_char_start = 32;

    var base_char_end =  127;

    var ascii_char_size = Array(4,4,4,6,6,10,8,4,5,5,6,6,4,6,4,6,6,6,6,6,6,6,6,6,6,6,4,4,8,6,8,6,12,8,8,9,8,8,7,9,8,3,6,8,7,11,9,9,8,9,8,8,8,8,8,10,8,8,8,6,11,6,6,6,4,7,7,7,7,7,3,7,7,3,3,6,3,11,7,7,7,7,4,7,3,7,6,10,7,7,7,6,6,6,9,6);

 

    for(i=0; i<string_value_length; i++){

        character = string_value.substring(i,(i+1));

        ascii_code = character.charCodeAt(0);

 

        if(ascii_code < base_char_start){

            character_width = special_char_size;

        }else if(ascii_code <= base_char_end){

            idx = ascii_code - base_char_start;

            character_width = ascii_char_size[idx];

        }else if(ascii_code > base_char_end){

            character_width = multibyte_char_size;

        }

        total_width += character_width;

    }


    return total_width;

}








function GblMsgBoxHtml(msg,url){
	document.getElementById("alertTxt").innerHTML = msg;

	if(url){		
		document.getElementById("alertCloseBtn").innerHTML = "";
		document.getElementById("alertBtn").innerHTML = "<input type='button' class='btn_notice_reg' value='확인' onclick=\""+url+"\">";
	}

	$(".GblNotice_open").click();
	return;
}

function GblMsgBox(msg,url){
	document.getElementById("alertTxt").innerText = msg;

	if(url){		
		document.getElementById("alertCloseBtn").innerHTML = "";
		document.getElementById("alertBtn").innerHTML = "<input type='button' class='btn_notice_reg' value='확인' onclick=\""+url+"\">";
	}

	$(".GblNotice_open").click();
	return;
}

function GblMsgConfirmBox(msg,url){
	document.getElementById("confirmTxt").innerText = msg;

	if(url){
		document.getElementById("confirmBtn").innerHTML = "<input type='button' class='btn_notice_reg_add' value='확인' onclick=\""+url+"\">";
	}

	$(".conFirm_open").click();
	return;
}

function GblMsgConfirmBox2(msg,url){
	document.getElementById("confirmTxt").innerText = msg;

	if(url){
		document.getElementById("confirmBtn").innerHTML = "<input type='button' class='btn_notice_reg_add' value='네' onclick=\""+url+"\">";
	}

	$(".conFirm_open").click();
	return;
}

function isNumeric(num, opt){
	// 좌우 trim(공백제거)을 해준다.
	num = String(num).replace(/^\s+|\s+$/g, "");

	if(typeof opt == "undefined" || opt == "1"){
	// 모든 10진수 (부호 선택, 자릿수구분기호 선택, 소수점 선택)
	var regex = /^[+\-]?(([1-9][0-9]{0,2}(,[0-9]{3})*)|[0-9]+){1}(\.[0-9]+)?$/g;
	}else if(opt == "2"){
	// 부호 미사용, 자릿수구분기호 선택, 소수점 선택
	var regex = /^(([1-9][0-9]{0,2}(,[0-9]{3})*)|[0-9]+){1}(\.[0-9]+)?$/g;
	}else if(opt == "3"){
	// 부호 미사용, 자릿수구분기호 미사용, 소수점 선택
	var regex = /^[0-9]+(\.[0-9]+)?$/g;
	}else{
	// only 숫자만(부호 미사용, 자릿수구분기호 미사용, 소수점 미사용)
	var regex = /^[0-9]$/g;
	}

	if(regex.test(num)){
	  num = num.replace(/,/g, "");
	  return isNaN(num) ? false : true;
	}else{
	  return false;
	}
}




function fn_Number(obj,e){
	if(e.which=='229' || e.which=='197' && $.browser.opera) {
		setInterval(function(){
			obj.trigger('keyup');
		}, 100);
	}

/*
	48, 49, 50, 51, 52, 53, 54, 55, 56, 57, // 0 ~ 9 Key
	96, 97, 98, 99, 100, 101, 102, 103, 104, 105, // 키패드 0 ~ 9 Key
	189, 109, // -, 키패드 - Key
	8, 46, // Back Space, Delete Key
	37, 39, // ←, → 방향 Key
	9, // Tab Key
	35, 36, // End, Home Key
	110, 190,		//dot 
	144	//NumLock
	13 //enter
*/
	
	if (!(e.which && (e.which >= 48 && e.which <= 57) || (e.which >= 96 && e.which <= 105) || e.which == 8 || e.which == 46 || e.which == 37 || e.which == 39 || e.which == 9 || e.which == 35 || e.which == 36 || e.which == 110 || e.which == 190 || e.which == 144 || e.which == 13)) {
		e.preventDefault();
	}
	
	var value = obj.val().match(/[^0-9^.]/g);
	if(value!=null) {
		obj.val(obj.val().replace(/[^0-9^.]/g,''));
	}
}





function getNumber(obj){
	var num01;
	var num02;
	var rgx1 = /\D/g;  // /[^0-9]/g 와 같은 표현

	num01 = obj.val();
	num02 = num01.replace(rgx1,"");
	num01 = setComma(num02);
	obj.val(num01);
}

function setComma(inNum){     
	var outNum;
	var rgx2 = /(\d+)(\d{3})/; 

	outNum = inNum; 
	while (rgx2.test(outNum)) {
		outNum = outNum.replace(rgx2, '$1' + ',' + '$2');
	}
	return outNum;
}




function maxLengthCheck(object){
    if (object.value.length > object.maxLength){
        object.value = object.value.slice(0, object.maxLength);
    }
}





function urldecode(str){
	return decodeURIComponent((str + '').replace(/%(?![\da-f]{2})/gi, function(){
		return '%25';
	}).replace(/\+/g, '%20'));
}



function isCellPhone(p){
	p = p.split('-').join('');
	var regPhone = /^((01[1|6|7|8|9])[1-9]+[0-9]{6,7})|(010[1-9][0-9]{7})$/;
	return regPhone.test(p);
}


function isEmailChk(email){
	var re = /^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/i;
	return re.test(email);
}




function ImgFileChk(fname,no){
	upFile = $("#upfile"+no).val();

	if( upFile != "" ){
		var ext = $('#upfile'+no).val().split('.').pop().toLowerCase();

		if($.inArray(ext, ['jpg','gif','png']) == -1) {
			alert('jpg, gif, png\n파일만 등록이 가능합니다.');
			$("#upfile"+no).val('');
			$("#file_route"+no).val('');
			return;
		}


		var fileSize = 0;

		// 브라우저 확인
		var browser=navigator.appName;

		file = document[fname]['upfile'+no];
		
		// 익스플로러일 경우
		if(browser=="Microsoft Internet Explorer"){
			var oas = new ActiveXObject("Scripting.FileSystemObject");
			fileSize = oas.getFile(file.value).size;

		// 익스플로러가 아닐경우			
		}else{
			fileSize = file.files[0].size;
		}

		fS = Math.round(fileSize / 1024);

		if(fS > 2048){
			alert('이미지 파일은 2MB이상 등록할 수 없습니다.');
			$("#upfile"+no).val('');
			$("#file_route"+no).val('');
			return;
		}
	}

	$("#file_route"+no).val(upFile);
}





function ImgFileSizeChk(fname,fsize,no){
	upFile = $("#upfile"+no).val();

	if( upFile != "" ){
		var ext = $('#upfile'+no).val().split('.').pop().toLowerCase();

		if($.inArray(ext, ['jpg','jpeg','gif','png']) == -1) {
			alert('jpg, jpeg, gif, png\n파일만 등록이 가능합니다.');
			$("#upfile"+no).val('');
			$("#file_route"+no).val('');
			return;
		}


		var fileSize = 0;

		// 브라우저 확인
		var browser=navigator.appName;

		file = document[fname]['upfile'+no];
		
		// 익스플로러일 경우
		if(browser=="Microsoft Internet Explorer"){
			var oas = new ActiveXObject("Scripting.FileSystemObject");
			fileSize = oas.getFile(file.value).size;

		// 익스플로러가 아닐경우			
		}else{
			fileSize = file.files[0].size;
		}

		fS = Math.round(fileSize / 1024);
		fC = fsize * 1024

		if(fS > fC){
			alert('이미지 파일은 '+fsize+'MB이상 등록할 수 없습니다.');
			$("#upfile"+no).val('');
			$("#file_route"+no).val('');
			return;
		}
	}

	$("#file_route"+no).val(upFile);
}





function UploadFileChk(fname,fsize,no){
	upFile = $("#upfile"+no).val();

	if( upFile != "" ){
		var ext = $('#upfile'+no).val().split('.').pop().toLowerCase();

		if($.inArray(ext, ['gif','jpg','jpeg','bmp','png','swf','doc','docx','txt','pdf','xls','xlsx','hwp','ico','wmv','wma','mp3','dwg','dxf','ai','ppt','pptx','zip','egg']) == -1) {
			alert('등록할 수 없는 파일입니다.');
			$("#upfile"+no).val('');
			$("#file_route"+no).val('');
			return;
		}


		var fileSize = 0;

		// 브라우저 확인
		var browser=navigator.appName;

		file = document[fname]['upfile'+no];
		
		// 익스플로러일 경우
		if(browser=="Microsoft Internet Explorer"){
			var oas = new ActiveXObject("Scripting.FileSystemObject");
			fileSize = oas.getFile(file.value).size;

		// 익스플로러가 아닐경우			
		}else{
			fileSize = file.files[0].size;
		}

		fS = Math.round(fileSize / 1024);
		fC = fsize * 1024

		if(fS > fC){
			alert('첨부파일은 '+fsize+'MB이상 등록할 수 없습니다.');
			$("#upfile"+no).val('');
			$("#file_route"+no).val('');
			return;
		}
	}

	$("#file_route"+no).val(upFile);
}