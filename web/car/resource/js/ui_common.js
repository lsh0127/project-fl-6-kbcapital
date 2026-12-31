// version1.9 / 2018-05-30

/******************************************************
	Size define
******************************************************/
var main_size = function (){
	this.init();
};
main_size.prototype = {
	init: function(){
		this.setVar();
		this.setSize();
		this.gnbMenu();
	},
	setVar: function(){
		this.header = $('#header');
		this.processBar = $('.process_bar_area');
		this.container = $('#container');
		this.contentsArea = $('.contents_area');
		this.footer = $('#footer');
		this.loginArea = $('.login_wrap');
        this.winH = $(window).outerHeight(true);
        this.winW = $(window).outerWidth(true);
        this.docH = $(document).outerHeight(true);
		this.headerH = this.header.outerHeight(true);
		this.processBarH = this.processBar.outerHeight(true);
		this.containerH = this.container.outerHeight(true);
		this.footerH = this.footer.outerHeight(true);
	},
	setSize: function(){
		
		// 메인페이지판단
		var mainType = $('#container').attr('class');
		if ( mainType == 'main' ){
		} else {
		};

		// 로그인페이지 height 정의
		this.loginArea.css({'height': this.docH });

		// 사이즈 정의
		var containerH = this.winH - this.headerH,
			contsAreaMinHeight = this.winH - (this.headerH + this.footerH);

		// 진행단계 있는 페이지의 경우
		if( $('body').find('.process_bar_area').length > 0 ){
			var containerH = containerH - this.processBarH,
				contsAreaMinHeight = contsAreaMinHeight - this.processBarH;
		};

		// 사이즈 실행
		this.container.css({ 'height': containerH });
		this.contentsArea.css({'min-height': contsAreaMinHeight});
		
		// 이지톡
		$('body').find('#quick, .quick_talk').css({ 'height': this.winH });
	},
	gnbMenu: function() {
	}
};

$(window).on('load resize', function() {
	new main_size();
});

$(document).ready(function(){
	new main_size();
	preLoad_function(); // 페이지로드시 필수함수 callback으로 사용
});


/******************************************************
	메인스크립트
******************************************************/
// 사전로드 스크립트
// 페이지로드시 필수함수 callback으로 사용
var preLoad_function = function(){
	$('.eb_input').inputFunction({ Type: 'normal' });
	$('.eb_select').inputFunction({ Type: 'select' });
	$('.tab[data-ui="UI_tab"]').tabBox({ Type: 'normal' });
	$('.tab[data-ui="UI_tab_sep"]').tabBox({ Type: 'separate_far' });
	eb_tbl_inquiry();
	eb_tbl_addinfo();
	eb_active_tbl();
	calendar_date();
	eb_accordion();
	eb_toggle();
	eb_tree_select();
	checkAll();
	quick_menu();
	scroll_made_wrap();
	scroll_made_wrap2();
	inputEraser();
	inputEraserLogin();
}

/******************************************************
	plugin
******************************************************/
// input size
$.fn.inputFunction = function(options){
	var defaults = {
		Type: null
	}
	var o = $.extend( defaults, options );
	return this.each(function(){
		var $this = $(this);
		if ( $this.attr('data-width') ){
			var $thisUnit = $this.attr('data-width').substring($this.attr('data-width').length - 1);
			if ( $thisUnit == '%' ){
				var $thisWidth = $this.attr('data-width').replace(/[^0-9]/gi,"");
			} else {
				var $thisWidth = $this.attr('data-width');
			}
			if ( o.Type == 'normal' ){
				if ( $thisUnit == '%'){
					$this.css({ 'width' : $thisWidth +'%'});
				} else {
					$this.css({ 'width' : $thisWidth +'px'});
				};
			} else if ( o.Type == 'select' ){
				if ( $thisUnit == '%'){
					$this.css({ 'width' : $thisWidth +'%'});
				} else {
					$this.css({ 'width' : $thisWidth +'px'});
				};

			};
		};
	});
}

// tab
$.fn.tabBox = function(options) {
	var defaults = {
		Type: null
	}
	var o = $.extend( defaults, options );// 기본옵션값 replace
	return this.each(function(){
		var $this = $(this);
		var $thisLI = $this.find('li')
		var $thisLength = $thisLI.length;
		$thisLI.css({ 'width' : (100 / $thisLength) +'%' });	

		if ( o.Type == 'normal' ){ // 형제를 찾아가는 구조
			$thisLI.on('click',function(e){
				var idx = $(this).index();
				$(this).addClass('active').attr('aria-selected','true').siblings().removeClass('active').attr('aria-selected','false');
				$(this).parent().parent('.tab_area').next('.tab_view_area').children('div.tab_in').eq(idx).show().attr('aria-hidden','false').siblings().hide().attr('aria-hidden','true');
			});
		}
		if ( o.Type == 'separate_far' ){ // #layout로 찾아가는 구조
			$thisLI.on('click',function(e){
				var idx = $(this).index();
				$(this).addClass('active').attr('aria-selected','true').siblings().removeClass('active').attr('aria-selected','false');
				$(this).parents('#layout').find('.tab_view_area[data-ui="separate_far"]').children('div.tab_in').eq(idx).show().attr('aria-hidden','false').siblings().hide().attr('aria-hidden','true');
				if($this.hasClass('float_bottom')==true){
					$('.toggle_page').eq(idx).addClass('on').show().siblings().removeClass('on').hide();
				}
			});
		}
	});	
}


/******************************************************
	퀵메뉴
******************************************************/
var quick_menu = function(){
	$('.quick_cal_open').click(function(){
		$(this).addClass('on');
		$(this).siblings().removeClass('on');
		$('.quick_close, .quick_dim').show();
		$('.quick_cal').show();
		$('.quick_talk').hide();
		$('#quick').animate({ 'right' : '850px' }, 300);
	});
	// 180530 수정이력: 실비소프트 요청으로 talk버튼 클릭시 영역 나오는 기능 막음.
	$('.quick_talk_open').click(function(){		
		// $(this).addClass('on');
		// $(this).siblings().removeClass('on');		
		// $('.quick_close, .quick_dim').fadeIn(300);
		// $('#quick').animate({ 'right' : '390px' }, 300);
		$('.quick_cal').hide();
		// $('.quick_talk').show();
	});
	$('.quick_close, .quick_dim').click(function(){		
		$('.quick_menu ul li').removeClass('on');
		setTimeout(function(){
			$('.quick_close').hide();
			$('.quick_talk').hide();
		},300)
		$('.quick_dim').fadeOut(300);
		$('#quick').animate({ 'right' : '0px' }, 300);
	});
}


/******************************************************
	Accordion & Toggle
******************************************************/

var eb_accordion = function(){
	$('.eb_accordion').on('click', 'li .title', function(){
	// $('.eb_accordion li .title').click(function(){		
		$(this).parent().toggleClass('on');
		$(this).parent().siblings().removeClass('on');
		$(this).siblings().slideToggle(300);
		$(this).parent().siblings().children('.text').slideUp(300);
		//var _thisPosition = $(this).position().top;
		//$('html, body').scrollTop(_thisPosition);
	});
}

var eb_toggle = function(){
	$('div.toggle_btn_pack[data-ui="UI_toggle"] .eb_btn_toggle').click(function(){
	e.preventDefault();
	var _this = $(e.currentTarget);
	_this.addClass('active').siblings().removeClass('active')
	});
}


/******************************************************
	Table function
******************************************************/
var eb_tbl_inquiry = function(){
	$('.btn_open_detail').addClass('on')
	$('.btn_open_detail').click(function(){
		var _this = $(this);
		var speed = 300;
		if( !_this.hasClass('on') ){
			_this.addClass('on').parents('.eb_tbl_inquiry_group').find('.inquiry_detail_area').slideDown(speed)
		}else{
			_this.removeClass('on').parents('.eb_tbl_inquiry_group').find('.inquiry_detail_area').slideUp(speed)
		}
	})
}

var eb_tbl_addinfo = function(){
	$('.btn_open_addinfo').addClass('on')
	$('.btn_open_addinfo').click(function(){
		var _this = $(this);
		var speed = 300;
		if( !_this.hasClass('on') ){
			_this.addClass('on').parent().next('.toggle_tbl').slideDown(speed)
		}else{
			_this.removeClass('on').parent().next('.toggle_tbl').slideUp(speed)
		}
	})
}

var eb_active_tbl = function(){
	var process_bar_area =  $('.process_bar_area'),
		process_bar_areaH = process_bar_area.outerHeight(true),
		process_step_li = process_bar_area.find('.limit_step li');
	$('table.active_tbl').on('click', 'tbody tr' ,function(){
	// $('table.active_tbl tbody tr').click(function(){
		var _this = $(this);
		// 상담목록 선택시 선택목록 활성화
		if( !_this.children('td').hasClass('empty') ){
			_this.addClass('selected');
			_this.siblings().removeClass('selected');

			// if( _this.find('.status_icon').length > 0 ){
			// 	var iconClass = _this.find('.status_icon').attr('class'),
			// 		iconNum = iconClass.charAt(iconClass.length-1) -1;

			// 	// 상당목록 선택 시 프로세스 바 디자인 활성화
			// 	process_bar_area.animate({'margin-top': -process_bar_areaH });
			// 	// 상당목록 선택 시 상담단계에 따른 step 활성화 
			// 	process_step_li.removeClass('on');
			// 	process_step_li.eq(iconNum).addClass('on').prevAll().addClass('on');
			// };
		};
	});

}

var eb_tree_select = function(){
	$('div.tree1 ul li').click(function(){
		$(this).siblings().removeClass('selected')
		$(this).addClass('selected');		
		$('div.tree2').removeClass('ready');
		$('div.tree3').addClass('ready');
		$('div.tree4').addClass('ready');
	});	
	$('div.tree2 ul li').click(function(){
		$(this).siblings().removeClass('selected')
		$(this).addClass('selected');		
		$('div.tree3').removeClass('ready');
		$('div.tree4').addClass('ready');
	});	
	$('div.tree3 ul li').click(function(){
		$(this).siblings().removeClass('selected')
		$(this).addClass('selected');		
		$('div.tree4').removeClass('ready');
	});	
	$('div.tree4 ul li').click(function(){
		$(this).siblings().removeClass('selected')
		$(this).addClass('selected');		
	});	
}



/******************************************************
	Form Input
******************************************************/
// input text 입력문구 삭제버튼 (로그인페이지)
var inputEraserLogin = function(){
	var inputEach =  $('.login_eb_input input');
	inputEach.each(function(){
		var _this = $(this),
			_thisP = _this.parent(),
			btnDelete = _thisP.find('.btn_cleartext'),
			_thisInput = _thisP.find('input'),
			placeholder= _thisInput.attr('placeholder');
		// 버튼 노출 function
		var btnShowHide = function(){
			if( _this.val().length > 0 && _this.attr('readonly') != 'readonly' ){
				btnDelete.show();
			}else{
				btnDelete.hide();
			};
		};
		btnShowHide();

		// 버튼 클릭시 인풋내용 삭제 및 재 포커스잡기
		btnDelete.click(function(){
			btnDelete.hide();
			_thisInput.val('').attr('placeholder', placeholder).focus();
		});

		_this.blur(function(){
			// input focus 시 버튼 노출여부
			setTimeout(function(){
				btnDelete.hide();
			},150);

			// 키 입력 시 이벤트 (readonly, disable 제외)
			if( !_this.attr('readonly') || !_this.attr('disabled') ){
				_this.on('keydown keyup',function(){
					btnShowHide();
				});
			};
		});

		_this.focus(function(){
			btnShowHide();
			// 키 입력 시 이벤트 (readonly, disable 제외)
			if( !_this.attr('readonly') || !_this.attr('disabled') ){
				_this.on('keydown keyup',function(){
					btnShowHide();
				});
			};
		});

	});
};


// input text 입력문구 삭제버튼 (일반페이지)
var inputEraser = function(){
	var inputEach =  $('.eb_input input');
	inputEach.each(function(){
		var _this = $(this),
			_thisP = _this.parent(),
			btnDelete = _thisP.find('.btn_cleartext'),
			_thisInput = _thisP.find('input.eb_input'),
			placeholder= _thisInput.attr('placeholder');
			btnTag = '<span class="btn_cleartext"></span>'
		// 버튼 노출 function
		var btnShowHide = function(){
			if( _this.val().length > 0 && _this.attr('readonly') != 'readonly' ){
				if(!_thisP.find('.btn_cleartext').length > 0 ){
					_this.parent().append(btnTag)
				}
			}else{
				btnDelete.hide();
				_thisP.find('.btn_cleartext').remove()
			};
		};
		// btnShowHide();

		// 버튼 클릭시 인풋내용 삭제 및 재 포커스잡기 ( input의 부모에 .none_btnclear 추가 시 미적용  )
		if( !_this.parent().hasClass('none_btnclear')){
			_this.blur(function(){
				// input focus 시 버튼 노출여부
				setTimeout(function(){
					_thisP.find('.btn_cleartext').remove()
				},150);

				// 키 입력 시 이벤트 (readonly, disable 제외)
				if( !_this.attr('readonly') || !_this.attr('disabled') ){
					_this.on('keydown keyup',function(){
						btnShowHide();
					});
				};
			});

			_this.focus(function(){
				btnShowHide();
				// 키 입력 시 이벤트 (readonly, disable 제외)
				if( !_this.attr('readonly') || !_this.attr('disabled') ){
					_this.on('keydown keyup',function(){
						btnShowHide();
					});
				};
			});
		};
	});

	$(document).on('click','.btn_cleartext', function(){
		var _this = $(this),
			_thisP = _this.parent(),
			_thisInput = _thisP.find('input.eb_input'),
			placeholder= _thisInput.attr('placeholder');
		_this.parent().find('input').val('').attr('placeholder', placeholder).focus();

		if( !_this.parents('.login_eb_input') ){
			_this.remove()
		};
	});
};



var checkAll = function(){
	// $('.check_all input').click(function(){
	// 	var _this = $(this);
	//     if (_this.is(':checked') == true){
	// 		$('.eb_tbl_wrap').find('.check_ea input').prop('checked',true);
	//     } else {
	//         $('.eb_tbl_wrap').find('.check_ea input').prop('checked',false);
	//     }
	// });
};


/******************************************************
	date Picker function
******************************************************/
var calendar_date = function(){
	var inputDate = $(".datepicker");
	inputDate.each(function(){
		var inputDate = $(this)
		var changeYearButtons = function(){
			setTimeout(function(){
				var widgetHeader = inputDate.datepicker("widget").find(".ui-datepicker-header");
				var prevYrBtn = $('<a class="prevYear" title="prevYear">Prev Year</a>');
				prevYrBtn.on("click", function(){
					$.datepicker._adjustDate(inputDate, -1, 'Y');
				});
				var nextYrBtn = $('<a class="nextYear" title="nextYear">Next year</a>');
				nextYrBtn.on("click", function(){
					$.datepicker._adjustDate(inputDate, +1, 'Y');
				});
				prevYrBtn.appendTo(widgetHeader);
				nextYrBtn.appendTo(widgetHeader);
			}, 1);
		};
		inputDate.datepicker({
			showMonthAfterYear : true,
			dayNamesMin: ['일', '월', '화', '수', '목', '금', '토'],
			monthNames:  [ "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12" ],
			dateFormat: "yy.mm.dd",
			isRTL: true,
			beforeShow: function(input){
				changeYearButtons();
				setTimeout(function(){
					inputDate.addClass('focus');
					inputDate.after('<span class="date_arrow"><span class="arrow"></span></span>');
					inputDate.next('span.date_arrow').fadeIn('fast');
					$('#ui-datepicker-div').insertAfter('.datepicker.focus').css({'top':0, 'left':'0'});
				});		

			},
			onClose: function(input){
				inputDate.removeClass('focus');			
				inputDate.parent().find('.date_arrow').fadeOut('fast');
				inputDate.parent().find('.date_arrow').remove();
				// $('#ui-datepicker-div').remove()
			},
		});

	});
}



/******************************************************
	POPUP ALERT event
******************************************************/
/* popup Show */
var popupShow = function(W, H, ID){ // 가로, 세로, ID값
	var $ID = $('#' + ID);
	$ID.popupCustom({ 
		type: 'popup', 
		action: 'open',
		id: ID, 
		width: W, 
		height: H 
	});
}
/* popup Close */
var popupClose = function(action, ID){ // 종류, 액션, ID값
	var $ID = $('#' + ID);
	$ID.popupCustom({ 
		type: 'popup',
		action: action,
		id: ID
	});
}
/* popup AllClose */
var popupAllClose = function(action){ // 종류, 액션
	$(document).popupCustom({ 
		type: 'popup',
		action: action
	});
}
/* alert Show */
var alertShow = function(W, H, ID){ // 가로, 세로, ID값
	var $ID = $('#' + ID);
	$ID.popupCustom({ 
		type: 'alert', 
		action: 'open',
		id: ID, 
		width: W, 
		height: H	 
	});
}
/* alert Close */
var alertClose = function(action, ID){ // 종류, 액션, ID값
	var $ID = $('#' + ID);
	$ID.popupCustom({ 
		type: 'alert',
		action: action,
		id: ID
	});
}
/* alert AllClose */
var alertAllClose = function(action){ // 종류, 액션
	$(document).popupCustom({ 
		type: 'alert',
		action: action
	});
}

/******************************************************
	POPUP & ALERT function (2단팝업까지 지원)

	Usage) 
	$(selector).popupCustom({ option })
	- type: popup, alert
	- action: open, hide, remove
	
******************************************************/
$.fn.popupCustom = function(options){
    
	// 변수선언
	var defaults = {
		//옵션
		type: 'popup',
		action: 'open',
		id: null,
		width: null,
		height: null,
		TBmargin: 40 // 상,하단여백
	}
	var popup = {
		defaultZindex: 900, // 비활성 z-index
		targetZindex: 1002, // 활성 z-index
		dimClass: 'popup_dim', // 딤 클래스		
		activeClass: 'popup_active', // 활성화 클래스
		wrapClass: 'popup_wrap', // 팝업 클래스		
		headerClass: 'popup_header', // 헤더 클래스	
		layerClass: 'popup_layer', // 자기자신 클래스	
		scrollArea: 'scroll_area', // 스크롤 클래스
		footerClass: 'popup_footer', // 푸터 클래스
		btnHide: '[data-action="popup_hide"]', // 닫기버튼
		btnRemove: '[data-action="popup_remove"]' // 삭제버튼		
	}
	var alert = {
		defaultZindex: 1900, // 비활성 z-index
		targetZindex: 2002, // 활성 z-index
		dimClass: 'alert_dim', // 딤 클래스		
		activeClass: 'alert_active', // 활성화 클래스
		wrapClass: 'alert_wrap', // 팝업 클래스		
		headerClass: 'alert_header', // 헤더 클래스	
		layerClass: 'alert_layer', // 자기자신 클래스	
		scrollArea: 'alert_scroll', // 스크롤 클래스
		btnHide: '[data-action="alert_hide"]', // 닫기버튼
		btnRemove: '[data-action="alert_remove"]' // 삭제버튼		
	}
	var o = $.extend( defaults, options );
	if ( o.type == 'popup' ) var o = $.extend( defaults, popup, options );
	if ( o.type == 'alert' ) var o = $.extend( defaults, alert, options );

	var $this = $(this),		
		thisID = ('#' +o.id),
		dimClass = $this.find('.' + o.dimClass),		
		alldimClass = $(document).find('.' + o.dimClass),
		wrapClass = $this.find('.' + o.wrapClass),
		allwrapClass =  $(document).find('.' + o.wrapClass),
		activeClass = o.activeClass,
		headerClass = $this.find('.' + o.headerClass),
		layerClass = $this.find('.' + o.layerClass),
		scrollArea = $this.find('.' + o.scrollArea),
		footerClass = $this.find('.' + o.footerClass),
		btnHide = $this.find(o.btnHide),
		btnRemove = $this.find(o.btnRemove);

	var windowW =  $(window).outerWidth(true),
		windowH =  $(window).outerHeight(true),
		documentW =  $(document).outerWidth(true),
		documentH =  $(document).outerHeight(true);

	var bodyScrollcontroll = $('html'), // 베이스body 스크롤제어하기 위한 class
		scrollW = 17, // 스크롤가로크기(브라우져)
        popup_docH = null, // 임의변수
		popup_docW = parseInt(o.width) + scrollW, // 스크롤생길시 팝업가로크기
		dimOpacity = 0.4, // 딤투명도
		maxH = windowH - o.TBmargin; // (전체창 - 상하단여백) 실제팝업크기
		 	
	return this.each(function(){
	    
		// 팝업오픈
		if ( o.action == 'open' ){ 
			var init = function(){				
				Show();
				Size(); 					
				Position(); 	
			};
			var Show = function (){ // 노출					
				alldimClass.css({ 'opacity' : '0'});
				allwrapClass.css({ 'z-index' : o.defaultZindex });
				$this.css({ 'z-index' : o.targetZindex });
				$this.prepend('<div class="' + o.dimClass + '" style="opacity:' + dimOpacity + '"></div>');	 
				layerClass.addClass(activeClass); 	
				$this.show();				
			};
			var Size = function (){ // 크기정의
				layerClass.css({ 'width': o.width, 'height': o.height }); 
				layerOriginH = layerClass.outerHeight(true)

				// 모바일 약관 화면 레이아웃.
				popup_docH = scrollArea.height() + headerClass.outerHeight(true) + footerClass.outerHeight(true); // 팝업의 실제 크기(리사이즈시 사용하기 위한 저장);				
				scrollArea.css({ 'overflow-y': 'auto', 'height': layerClass.height() - (headerClass.outerHeight(true) + footerClass.outerHeight(true)) }).scrollTop(0);  
				
				if( layerClass.height() > maxH ){ // 팝업이 창크기보다 큰 경우
					layerClass.css({ 'width': layerClass.width() + scrollW, 'height': maxH }); 
					scrollArea.css({ 'overflow-y': 'auto', 'height': layerClass.height() - (headerClass.outerHeight(true) + footerClass.outerHeight(true)) }).scrollTop(0);  					
				}
				if ( documentH > windowH ){ // 팝업내용이 윈도우창보다 큰 경우
					bodyScrollcontroll.css({ 'margin-right': scrollW, 'overflow-y': 'hidden' }); 
				}		
			};
			var Position = function (){ // 위치 지정				
				var xPosition = layerClass.width()/2; 
				var yPosition = layerClass.height()/2; 
				layerClass.css({ 'margin-left': -(xPosition), 'margin-top': -(yPosition) }); 
			};
			init();		
		}

		// 리사이즈
		$(window).on('resize', function(){ 				
			var windowH_re = $(window).outerHeight(true); 	
			layerClass.each(function(){
				mine = $(this);
				var maxH = windowH_re - o.TBmargin;
				if( windowH_re > windowH ){ // 리사이즈하는 창이 기존보다 큰 경우	
					mine.css({ 'height': maxH, 'max-height': layerOriginH }); 
					mine.find(scrollArea).css({ 'height': layerClass.height() - (headerClass.outerHeight(true) + footerClass.outerHeight(true)) });
					if( maxH > mine.height() ){ // 팝업이 최대크기보다 작을 경우
						mine.css({ 'width': o.width }); 
						mine.find(scrollArea).css({ 'overflow-y': 'auto' }); 	
					}  					
				}
				if( windowH_re < windowH ){ // 리사이즈하는 창이 기존보다 작을 경우			
					if( maxH < mine.height() ){ // 팝업이 최대크기보다 큰 경우
						mine.css({ 'width': o.width, 'height': maxH }); 
						mine.find(scrollArea).css({ 'overflow-y': 'auto', 'height': mine.height() - headerClass.outerHeight(true) - footerClass.outerHeight(true) });
					}  
				}
				var xPosition = mine.width()/2; 
				var yPosition = mine.height()/2; 
				mine.css({ 'margin-left': -(xPosition), 'margin-top': -(yPosition) }); 	
				setTimeout(function(){ windowH = $(window).outerHeight(true) }, 200) // 리사이즈시 0.2초뒤에 기존창크기를 계산함
				
			});
		});	  	

		/*
		 * 거래로그 페이지의 사용자팝업, 세션팝업 호출시의 이벤트 누적 현상 제거 (20190115)
		 *    - 최초 이벤트바인딩 누적의 문제를 발견했을 때는 아래 '숨기기버튼' 부분에 off()를 추가해서 전체 적용을 했었으나, 주소팝업의 닫기 버튼 등에 정의된 사용자정의 이벤트 핸들러가 삭제되는 문제가 있어서
		 *      현재 이벤트바인딩 누적의 문제가 남아있기는 하지만 거래로그 페이지만큼 문제가 되지는 않는다고 판단, 거래로그 페이지의 두 팝업에만 이벤트 누적 제거 처리를 하기로 함.
		 */
		var btnHideId = $(btnHide).get(0).id || '';
		if(btnHideId == 'btn_userPopClose' || btnHideId == 'btn_sesnPopClose'){
		    btnHide.off('click');
		}
		
		// 숨기기 버튼
		btnHide.click( function(e){
			e.preventDefault;
			$(thisID).popupCustom({ type: o.type, action: 'hide',  id: o.id });			
		});
		
		// 삭제 버튼
		btnRemove.click( function(e){
			e.preventDefault;
			$(thisID).popupCustom({ type: o.type, action: 'remove',  id: o.id });
		});
		// 팝업닫기
		if ( o.action == 'hide' || o.action == 'remove' || o.action == 'hide_all' || o.action == 'remove_all'){ 
			$this.removeAttr('style'); 
			scrollArea.removeAttr('style'); 
			layerClass.removeClass(activeClass); 
			dimClass.remove(); 		 	
			alldimClass.css({ 'opacity' : dimOpacity }); 
			if ( $(document).find('.' + activeClass).length == 0 ) bodyScrollcontroll.css({ 'margin-right': '0px' }); 	
			if ( o.action == 'hide') $this.hide();
			if ( o.action == 'remove') $this.remove(); 
			if ( o.action == 'hide_all') $('.' + o.wrapClass).hide();
			if ( o.action == 'remove_all') $('.' + o.wrapClass).remove(); 
		}

		return false;
	});	
};

// 테이블 scroll영역 생성
var scroll_made_wrap  = function(){
	var tbl_scroll_made = $('.eb_tbl_pack.scroll_made > table, .eb_tbl_pack.scroll_made_long > table');
	tbl_scroll_made.each(function(){
		var _this = $(this);
		// _thisP_popup = _this.parents('.popup_wrap').hasClass('popup_wrap')
		// _thisP_inquiry = _this.parent().hasClass('inquiry_search_area')
		// _this_toggle = _this.hasClass('toggle_tbl')

		var madeScroll = function(){
			var scroll_made_wrap = '<div class="scroll_made_wrap"></div>',
				scroll_inner = '<div class="scroll_inner"></div>',
				scroll_inner_long = '<div class="scroll_inner_long"></div>';
			if( $('.eb_tbl_pack').hasClass('scroll_made_long') ){
				var scroll_inner = scroll_inner_long;
			};
			
			// fake thead 담을 영역 생성
			_this.parents('.eb_tbl_pack').prepend('<div class="tbl_fake_thead"><div class="tbl_fake_thead_inner"></div></div>');

			// table scroll 생성
			_this.wrap(scroll_inner);
			_this.parent().wrap(scroll_made_wrap);

			// fake thead 높이만큼 padding
			// var theadH = _this.find('thead').outerHeight(true)
			// _this.parent().css({'padding-top':theadH})

			// 기존 테이블의 thead를 복사하여 fake에 넣고 clone된 table의 tbody 삭제
			_this.clone().appendTo('.tbl_fake_thead_inner').find('tbody').remove();

			// 기존 테이블의 thead 삭제
			_this.parent().find('.eb_tbl_list_multi').find('thead').remove();

		};

		// if( !_thisP_popup && !_thisP_inquiry && !_this_toggle ){
		if( _this.hasClass('eb_tbl_list_multi') ){
			madeScroll();
		}
		// };
		
	});
};

//테이블 scroll영역2 생성
//[JGS]20190514 테이블 스크롤 2개를 사용하는 경우 eb_tbl_pack -> eb_tbl_pack2 | eb_tbl_list_multi -> eb_tbl_list_multi2
var scroll_made_wrap2  = function(){
    var tbl_scroll_made = $('.eb_tbl_pack2.scroll_made > table, .eb_tbl_pack2.scroll_made_long > table');
    tbl_scroll_made.each(function(){
        var _this = $(this);

        var madeScroll = function(){
            var scroll_made_wrap = '<div class="scroll_made_wrap"></div>',
                scroll_inner = '<div class="scroll_inner"></div>',
                scroll_inner_long = '<div class="scroll_inner_long"></div>';
            if( $('.eb_tbl_pack2').hasClass('scroll_made_long') ){
                var scroll_inner = scroll_inner_long;
            };
            
            // fake thead 담을 영역 생성
            _this.parents('.eb_tbl_pack2').prepend('<div class="tbl_fake_thead2"><div class="tbl_fake_thead_inner2"></div></div>');

            // table scroll 생성
            _this.wrap(scroll_inner);
            _this.parent().wrap(scroll_made_wrap);

            // 기존 테이블의 thead를 복사하여 fake에 넣고 clone된 table의 tbody 삭제
            _this.clone().appendTo('.tbl_fake_thead_inner2').find('tbody').remove();

            // 기존 테이블의 thead 삭제
            _this.parent().find('.eb_tbl_list_multi2').find('thead').remove();
        };

        if( _this.hasClass('eb_tbl_list_multi2') ){
            madeScroll();
        }
        
    });
};

//============================================= 이하 차세대 추가 ============================================= 
/**
 * 디버그 콘솔 찍기
 */
function dc(msg){

    if(console && console.log){
        console.log(msg);
    }
}

/**
 * stringify() wrapper
 *
 * @param src
 */
function js(src){

    return JSON.stringify(src, null, 4); // 4 space formatting included
}

/**
 * 빈 값이면 true를 리턴한다.
 *
 * @param src
 * @returns {Boolean}
 */
function isEmpty(src){

    if(! src){
        return true;
    }else{
        if(src instanceof String){
            if($.trim(src).length == 0){ return true; }
        }
    }
    return false;
}

/**
 * 빈 값이 아니면 true를 리턴한다.
 *
 * @param src
 * @returns
 */
function isNotEmpty(src){

    return ! isEmpty(src);
}

/**
 * 해당 id를 갖는 html element의 값이 없을 경우 true를 리턴한다.
 *
 * @param elemId
 * @returns {Boolean}
 */
function isEmptyElem(elemId){

    if(isEmpty($('#'+elemId).val())){
        return true;
    }
    return false;
}

/**
 * 문자열의 바이트 길이 리턴
 *
 * @param src
 * @returns
 */
function getByteLen(src){

    var ret = 0;
    var multibyteFactor = 2; //EUC-KR 기준
    var len =  src.length;
    for(var i=0; i<len; i++){
        var c = escape(src.charAt(i));
        if(c.length > 4){
            ret += multibyteFactor;
        }else{
            ret ++;
        }
    }
    return ret;
}

/**
 * 테스트환경 (로컬서버/테스트서버) 일 경우에 true가 바인딩된다.
 */
var isTest = false;

(function (){ // IIME
    var href = location.href;
    var testBoolCnt = href.indexOf('localhost') + href.indexOf('127.0.0.1') + href.indexOf('dev-kbeasy.kbcapital.co.kr') + href.indexOf('220.85.44.98');
    // dc('testBoolCnt: '+ testBoolCnt);
    if(testBoolCnt > 0){ isTest = true; }
})();

/**
 * DOM Content Loaded
 */
$(function(){
    
});


