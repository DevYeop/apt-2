function swf_obj(src,w,h,swfid){
	swf_html = '';
	swf_html += '<OBJECT classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" WIDTH="'+w+'" HEIGHT="'+h+'" id="'+swfid+'">';
	swf_html += '<param name="movie" value="'+src+'">';
	swf_html += '<param name="quality" value="high">';
	swf_html += '<PARAM NAME="menu" VALUE="false">';
	swf_html += '<PARAM NAME="wmode" VALUE="transparent">';
	swf_html += '<EMBED src="'+src+'" menu="false" wmode="transparent" quality="high" WIDTH="'+w+'" HEIGHT="'+h+'" NAME="'+swfid+'"></EMBED>';
	swf_html += '<\/object>';
	document.write(swf_html);
}

//주민등록번호 유효성 체크
function chkResno(regid1, regid2)
{
	var resno = regid1 + regid2;

	fmt = /^\d{6}[1234]\d{6}$/;
	if (!fmt.test(resno)) {
		alert('잘못된 주민등록번호입니다.'); return false;
	}

	birthYear = (resno.charAt(6) <= '2') ? '19' : '20';
	birthYear += resno.substr(0, 2);
	birthMonth = resno.substr(2, 2) - 1;
	birthDate = resno.substr(4, 2);
	birth = new Date(birthYear, birthMonth, birthDate);

	if ( birth.getYear()%100 != resno.substr(0, 2) || birth.getMonth() != birthMonth || birth.getDate() != birthDate) {
		alert('잘못된 주민등록번호입니다.');
		return false;
	}

	buf = new Array(13);
	for (i = 0; i < 13; i++) buf[i] = parseInt(resno.charAt(i));

	multipliers = [2,3,4,5,6,7,8,9,2,3,4,5];
	for (i = 0, sum = 0; i < 12; i++) sum += (buf[i] *= multipliers[i]);

	if ((11 - (sum % 11)) % 10 != buf[12]) {
		alert('잘못된 주민등록번호입니다.');
		return false;
	}
	return true;
}

//사업자등록번호 유효성 체크(숫자10자리)
function checkBiz(vencod) 
{ 
	var sum = 0; 
	var getlist = new Array(10); 
	var chkvalue =new Array("1","3","7","1","3","7","1","3","5");  

	try
	{
		for(var i=0; i<10; i++) 
		{ 
			getlist[i] = vencod.substring(i, i+1); 
		}         

		for(var i=0; i<9; i++) 
		{ 
			sum += getlist[i]*chkvalue[i]; 
		}  

		sum		= sum + parseInt((getlist[8]*5)/10); 
		sidliy	= sum % 10; 
		sidchk	= 0;        

		if(sidliy != 0)
		{ 
			sidchk = 10 - sidliy; 
		} 
		else 
		{
			sidchk = 0; 
		}         

		if(sidchk != getlist[9]) 
		{ 
			return false; 
		} 

		return true; 
	}
	catch(e)
	{
		return false;
	}
}

//HTML제거 함수
function trimHTML(strHtml){
	var objRegExp = new RegExp("<html(.*|)<body([^>]*)>","gi");
	strHtml = strHtml.replace(objRegExp,"");

	var objRegExp = new RegExp("</body(.*)</html>(.*)","gi");
	strHtml = strHtml.replace(objRegExp,"");

	var objRegExp = new RegExp("<[/]*(div|layer|body|html|head|meta|form|input|select|textarea|base|font|br|p|b|img|embed|object|span|table|tbody|tr|td|embed|u|a|strong|li|em|col|bgsound|script|center|h1|hr|o:p)[^>]*>","gi");
	strHtml = strHtml.replace(objRegExp,"");

	var objRegExp = new RegExp("<(style|script|title|link)(.*)</(style|script|title)>","gi");
	strHtml = strHtml.replace(objRegExp,"");

	var objRegExp = new RegExp("<[/]*(scrit|style|title|xmp)>","gi");
	strHtml = strHtml.replace(objRegExp,"");

	var objRegExp = new RegExp("&nbsp;","gi");
	strHtml = strHtml.replace(objRegExp,"");

	return strHtml;
}

function imgResize(target_img, g_width, g_height)
{
    var newX, newY;
    var newHeight, newWidth;
    var newImg;

    var maxWidth = g_width;
    var maxHeight = g_height;

    newImg = new Image();
    newImg.src = target_img.src;
    imgw = newImg.width;
    imgh = newImg.height;

    /*
	if (imgw*1.2 >= imgh) {
    	return false;
    }
	*/

    if (imgw > maxWidth || imgh > maxHeight)
    {
        if(imgw > imgh)
        {
            if(imgw > maxWidth)
                newWidth = maxWidth;
            else
                newWidth = imgw;
            newHeight = Math.round((imgh*newWidth)/imgw);
        }
        else
        {
            if(imgh > maxHeight)
                newHeight = maxHeight;
            else
                newHeight = imgh;
            newWidth = Math.round((imgw*newHeight)/imgh);
        }
    }
    else
    {
        newWidth = imgw;
        newHeight = imgh;
    }
    newX = maxWidth/2 - newWidth/2;
    newY = maxHeight/2 - newHeight/2;

	target_img.onload = null;
	target_img.src = newImg.src;
    target_img.width = newWidth;
    target_img.height = newHeight;

}


//년, 월, 일 입력시 나이 리턴
function getAge(yy, mm, dd) {

	days = new Date();
	gdate = days.getDate();
	gmonth = days.getMonth();
	gyear = days.getYear();
	age = gyear - yy;
	if((mm == (gmonth + 1)) && (dd <= parseInt(gdate))) {
		age = age;
	}
	else {
		if(mm <= (gmonth)) {
			age = age;
		}
		else {
			age = age - 1; 
		}
	}
	if(age == 0)
		age = age;
		
	return age;
}

function setDayVal(mday, objYear, objMonth, objDay)
{
	dateObj = new Date();

	var year = dateObj.getYear();
	var month = dateObj.getMonth() + 1;
	var date = dateObj.getDate() - mday;

	dateObj2 = new Date(year, month, date);

	objYear.value	= dateObj2.getYear();
	objMonth.value	= dateObj2.getMonth();
	objDay.value	= dateObj2.getDate();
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

function moveNextBox(str_size, form_element_name, next_form_element_name)
{
	if(form_element_name.value.length>=str_size)
		next_form_element_name.focus();
}

function isEmail(form_element_name){
	var email = form_element_name.value;
	var strPattern = "^[a-zA-Z0-9-_]+(\.[a-zA-Z0-9-_]+)*@[a-zA-Z0-9-_]+(\.[a-zA-Z0-9-_]+)+$";
	
	if (email.match(strPattern)){
		return true;
	}
	else{
		alert("이메일 주소를 적확히 입력해 주십시오.");
		form_element_name.focus();
		return false;
	}
} 

//basic function : 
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
		return false;
	}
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

function set_auto(site_id){
	var form = document.LOG;

	save_userid = getCookie(site_id+"save_userid");
	if(save_userid=="Y"){
		form.isSave.checked = true;
		form.userid.focus();
		form.userid.value = getCookie(site_id+"ck_userid");
		form.pwd.focus();
	}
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

function zoomZ(img){
	window.open("/module/common/zoom.php?img="+img,"img","left=100,top=100");
}

function openMovie(file_name){
	window.open("/module/common/viewMovie.php?fn="+file_name,"movie","left=0,top=0,width=350,height=350,scrollbars=auto");
}

function downFile(file_dir, file_name){
	location.href="/module/common/download.php?file_dir="+file_dir+"&file_name="+file_name;
}

function AutoAddr(key){
	url	= "/module/common/PostChoice.php?key="+key;
	window.open(url,"AutoAddr","toolbar=no,menubar=no,scrollbars=1,resizable=no,width=340,height=350");
}

function checkid(stype)
{
	var form = document.MEM;

	switch(stype){
		case 'N':
			stype = 'N';
			col_name	= form.nicname.value;
			if (form.nicname.value.length <= 0) {
				alert("닉네임을 입력해 주십시오!!") ;
				form.nicname.focus() ;
				return;
			}
			break;

		default:
			stype = '';
			col_name	= form.userid.value;

			if (form.userid.value.length < 4) {
				alert("아이디는 4글자 이상입니다!!") ;
				form.userid.focus() ;
				return;
			}
			break;
	}

	window.open('/module/common/UserIdCheck.php?stype='+stype+'&userid=' + col_name,'CheckID','top=200,left=500,width=300,height=200');
}

function find_zip(zip1,zip2,address) 
{
	openCenterWin('/module/common/find_zip.php?zip1='+zip1+'&zip2='+zip2+'&addr1='+address,'우편번호검색',450,280)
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
 flash_tag +='<embed src="'+e+'" quality="high" pluginspage="http://www.macromedia.com/go/getflashplayer" ';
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


function id_pwd_search(){
	var w = 410;
	var h = 223;
	var left = (screen.width) ? (screen.width-w)/2 : 0;
    var top = (screen.height) ? (screen.height-h)/2 : 0;
	var win = window.open("/member/find.html","sear","width="+w+", height="+h+", left="+left+", top="+top+", scrollbars=no");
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

function viewImage(img){ 
 W=img1.width; 
 H=img1.height; 
 O="width="+W+",height="+H+",scrollbars=no"; 
 imgWin=window.open("","",O); 
 imgWin.document.write("<html><head><title>:*:*:*:*:*:*: 그린텍 :*:*:*:*:*:*:</title></head>");
 imgWin.document.write("<body topmargin=0 leftmargin=0 style='text-align:center;'>");
 imgWin.document.write("<img src="+img+" onclick='self.close()' style='cursor:hand;'>");
 imgWin.document.close();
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


function calcHeight(FrameName,Target){
		if(!Target)	scrollTo(0,0)
		var the_height= document.getElementById(FrameName).contentWindow.document.body.scrollHeight; 
		document.getElementById(FrameName).height=the_height; 
}

function iFrameHeight(FrameName){
/*
	arg = document.getElementById(FrameName);

	arg.height = 0;
	arg.height = eval(arg.name+".document.body.scrollHeight");
*/
}

function pageing(fname,rs){
	form = document[fname];
	form.type.value = '';
	form.record_start.value = rs;
	form.target = '';
	form.submit();
}

function inputFocus(obj){
	inputType = obj.type;

	if(inputType == 'text' || inputType == 'password')	h = '20px';
	else	h = obj.style.height;

	obj.style.border = '1px solid #FF6000';
	obj.style.height = h;
}

function inputBlur(obj){
	obj.style.border='1px solid #a0a0a0';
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



function onlyNumberNew(event){
	var key = window.event ? event.keyCode : event.which;
	
	if ((event.shiftKey == false) && ((key  > 47 && key  < 58) || (key  > 95 && key  < 106) || key  == 35 || key  == 36 || key  == 37 || key  == 39 || key  == 8  || key  == 46  || key  == 144  || key  == 9 )){
		return true;
	} else {
		alert('숫자만 입력이 가능합니다');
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
*/
	
	if (!(e.which && (e.which >= 48 && e.which <= 57) || (e.which >= 96 && e.which <= 105) || e.which == 8 || e.which == 46 || e.which == 37 || e.which == 39 || e.which == 9 || e.which == 35 || e.which == 36 || e.which == 110 || e.which == 190 || e.which == 144)) {
		e.preventDefault();
	}
	
	var value = obj.val().match(/[^0-9^.]/g);
	if(value!=null) {
		obj.val(obj.val().replace(/[^0-9^.]/g,''));
	}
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


//제이쿼리 파라미터 받기
function getParameterByName(name) {
    name = name.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]");
    var regex = new RegExp("[\\?&]" + name + "=([^&#]*)"),
        results = regex.exec(location.search);
    return results === null ? "" : decodeURIComponent(results[1].replace(/\+/g, " "));
}