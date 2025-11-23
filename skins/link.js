//서브 일반페이지
function GoHome(){
	form = document.mFromGlobal;
	form.mCade01.value = '';
	form.mCade02.value = '';
	form.table_id.value = '';
	form.action = 'main.php';
	form.submit();
}

function GoMenu(name){
	form = document.mFromGlobal;
	form.mCade01.value = '';
	form.mCade02.value = '';
	form.action = eval(name);
	form.submit();
}

//서브 일반페이지
function GoSubMenu(c1,c2){
	form = document.mFromGlobal;
	form.mCade01.value = c1;
	form.mCade02.value = c2;
	form.action = 'sub01.php';
	form.submit();
}
//서브 일반페이지
function GoSubMenuVars(c1,c2,vars){
	form = document.mFromGlobal;
	form.mCade01.value = c1;
	form.mCade02.value = c2;
	form.action = 'sub01.php?'+vars;
	form.submit();
}
//서브 일반페이지
function GoSubMenuVarsWrite(c1,c2,vars,w){
	form = document.mFromGlobal;
	form.mCade01.value = c1;
	form.mCade02.value = c2;
	form.type.value = w;
	form.action = 'sub01.php?'+vars;
	form.submit();
}

//서브 게시판페이지
function GoSubBoard(c1,c2,tab) {
	form = document.mFromGlobal;
	form.mCade01.value = c1;
	form.mCade02.value = c2;
	form.table_id.value = tab;
	form.action = 'sub02.php';
	form.submit();
}

//서브 게시판상세페이지
function GoSubBoardView(c1,c2,tab,uid) {
	form = document.mFromGlobal;
	form.mCade01.value = c1;
	form.mCade02.value = c2;
	form.table_id.value = tab;
	form.uid.value = uid;
	form.type.value = 'view';
	form.action = 'sub02.php';
	form.submit();
}

//구매후기작성
function GoSubOrderReview(c1,c2,tab,point,pid) {
	form = document.mFromGlobal;
	form.type.value = 'write';
	form.mCade01.value = c1;
	form.mCade02.value = c2;
	form.table_id.value = tab;
	form.action = "sub02.php?order_review_point="+point+"&order_review_uid="+pid;
	form.submit();
}


//상품문의작성
function GoSubOrderQna(c1,c2,tab,pid) {
	form = document.mFromGlobal;
	form.type.value = 'write';
	form.mCade01.value = c1;
	form.mCade02.value = c2;
	form.table_id.value = tab;
	form.action = "sub02.php?product_qna_uid="+pid;
	form.submit();
}

//서브 쇼핑몰페이지
function GoSubShop(c1,c2){
	form = document.mFromGlobal;
	form.mCade01.value = c1;
	form.mCade02.value = c2;
	form.action = 'sub03.php';
	form.submit();
}

//서브 쇼핑몰상세페이지
function GoSubShopView(c1,c2,uid){
	form = document.mFromGlobal;
	form.mCade01.value = c1;
	form.mCade02.value = c2;
	form.uid.value = uid;
	form.type.value = 'view';
	form.action = 'sub03.php';
	form.submit();
}

//서브 여행몰페이지
function GoSubTour(c1,c2){
	form = document.mFromGlobal;
	form.mCade01.value = c1;
	form.mCade02.value = c2;
	form.action = 'sub04.php';
	form.submit();
}

//서브 여행몰상세페이지
function GoSubTourView(c1,c2,uid){
	form = document.mFromGlobal;
	form.mCade01.value = c1;
	form.mCade02.value = c2;
	form.uid.value = uid;
	form.type.value = 'view';
	form.action = 'sub04.php';
	form.submit();
}


//게시판 읽기권한이 없는경우
function GoBoardLogin(name,userid) {
    if (eval(name) == "") {
        alert("서비스 준비중입니다.");
        return;    
    } else {
		GoMenu('login');
/*
		if(userid)	 return;
		else	document.location.href = "<?=$skin?>"+eval(name);
*/
	}
}

//일반페이지 탭메뉴적용
function SwapDivSetContent(n){
	Obj = document.getElementsByName('SwapLayer[]');

	for(i=0; i<Obj.length; i++){
		if(i == n)	 Obj[i].style.display = '';
		else	Obj[i].style.display = 'none';
	}
}

//회원탈퇴
function GoSecede(){
	sform = document.frm_secede;
	site_id = sform.site_id.value;
	userid = sform.userid.value;

	if(site_id && userid){
		if(confirm('회원탈퇴를 신청하시겠습니까?')){
			sform.type.value = 'secede';
			sform.target = 'ifra_secede';
			sform.action = '/skins/member/proc.php';
			sform.submit();
		}
	}
}

// 탑메뉴
	var login="login.php";							// 로그인
	var join="member.php?SET_PAGE_MTYPE=join";						// 회원가입
	var searchPwd="searchPwd.php?SET_PAGE_MTYPE=searchPwd";						// 회원가입
	var logout="/skins/module/login/logout_proc.php";								// 로그아웃
	var join_modify="member.php?SET_PAGE_MTYPE=join";						// 회원가입
	var policy01="member.php?mtype=policy01";	// 이용약관
	var policy02="member.php?mtype=policy02";	// 개인정보취급방침
	var cart="sub01.php?SET_PAGE_MTYPE=cart";	//장바구니(쇼핑몰)
	var orderlist="sub01.php?SET_PAGE_MTYPE=orderlist";	//주문내역(쇼핑몰)
	var mypage="sub01.php?SET_PAGE_MTYPE=mypage";	//마이페이지
	var coupon="sub01.php?SET_PAGE_MTYPE=coupon";	//쿠폰내역




	var IDsearch = "javascript:id_pwd_search();";							//id pwd 찾기
	var admin="/webmaster/";													// 관리자
	var manager="/manager/";													// 관리자
	

	var tour_cart="/subpage/sub01.php?SET_PAGE_MTYPE=tour_cart";	//장바구니(여행상품몰)
	var tour_orderlist="/subpage/sub01.php?SET_PAGE_MTYPE=tour_orderlist";	//예약내역(여행상품몰)


// 서브페이지
	var sub01="sub01.php";		// 일반페이지
	var sub02="sub02.php";		// 게시판페이지
	var sub03="sub03.php";		// 쇼핑몰페이지
	var sub04="sub04.php";		// 여행상품페이지

