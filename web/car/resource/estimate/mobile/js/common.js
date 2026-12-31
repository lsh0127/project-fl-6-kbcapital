
$(function(){
	// 페이지로드시 필수함수 callback으로 사용
	preLoad();

	//button (li > a)
	$('.list_tog_btn a, .request_list a').on('click', function(){
		var $btns = $(this).parent('li').siblings().find('a');
		$(this).addClass('active');
		$btns.removeClass('active');
	});
	
	//button (a)
	$('.quote_product a , .bx_attachend a').on('click', function(){
		if (!$(this).parent().is('.disabled')) {
			$(this).addClass('active').siblings().removeClass('active');
		}
	});
});




/***********************************************
	* 함수
************************************************/
// 페이지로드시 필수함수 callback으로 사용
var preLoad = function(){
	deviceKind();

	tabActiveBar();
	tabWrap();

	toggleBtn();

	inputRangeSet();
	inputRange();
	btnRangeSet();
	btnRange();

	fixedBtm();
}

//디바이스 분류 ==============================//
function deviceKind(){
	var userAgt = navigator.userAgent.toLowerCase();
	if(userAgt.indexOf('iphone') > -1 | userAgt.indexOf('ipad') > -1 | userAgt.indexOf('ipod') > -1){
		//아이폰에서 키패드 비활성후 하단에 키패드영역만큼 밀리는 현상
		$('input[type="text"], input[type="password"], textarea').each(function(){
			$(this).on('focus', function(){
				var scTop = parseInt($(window).scrollTop());
				$('html').animate({ scrollTop: scTop + 1}, 100);
			});
			$(this).on('blur', function(){
				var scTop = parseInt($(window).scrollTop());
				$('html').animate({ scrollTop: scTop - 1}, 100);
			});
		});
	}
}



//button ==============================//
function inputRangeSet(){
	if ($('input[type=range]').length > 0){
		$('input[type=range]').each(function(){
			var val = $(this).val();
			$(this).css('background', 'linear-gradient(to right, #ffba00 0%, #ffba00 '+ val +'%, #DDD ' + val + '%, #DDD 100%)');
		})
	}
}
function inputRange(){
	//input : range
	$('input[type=range]').on('input', function(){
		inputRangeSet();
	});
}
function btnRangeSet(){
	if ($('.list_graph_btn').length > 0){
		$('.list_graph_btn').each(function(){
			/*
			if ($(this).hasClass('auto')){
				$menu = $(this).find('li');
				num = parseInt($menu.length) - 1;
				wdh = 100 / num;
				wdh2 = wdh / 2;
	
				$menu.css({'width' : wdh + '%'});
				$(this).find('li:first-child, li:last-child').css({'width' : wdh2 + '%'});
			}
			*/
			$menu = $(this).find('li');
			num = parseInt($menu.length) - 1;
			wdh = 100 / num;
			wdh2 = wdh / 2;
	
			$menu.css({'width' : wdh + '%'});
			$(this).find('li:first-child, li:last-child').css({'width' : wdh2 + '%'});
		})
	}
}
function btnRange(){
	//range button
	$('.list_graph_btn a').on('click', function(){
		var $btns = $(this).parent('li').siblings().find('a');
		var $prvBtn = $(this).parent('li').prevAll().find('a');
		var $nxtBtn = $(this).parent('li').nextAll().find('a');
		$(this).addClass('active on');
		$prvBtn.addClass('on');
		$nxtBtn.removeClass('on');
		$btns.removeClass('active');
	});
}



//tab ==============================//
function tabActiveBar(){
	if ($('.tab_wrap.outer').length > 0){
		var btn = $('.tab_wrap.outer > .tab_tit a.active > span');
		var btnLft = $(btn).offset().left;
		var btnWdh = $(btn).outerWidth();
		$('.tab_wrap.outer > .tab_tit > .bar').stop().animate({'left' : btnLft, 'width' : btnWdh}, 500, 'easeInOutQuart');
	}
}
function tabWrap(){
	//tab : event
	if ($('.layerTab.tab_wrap').length > 0){
		$('.layerTab.tab_wrap').each(function(){
			$(this).children('.tab_tit').find('li a').each(function (i){
				$(this).parent('li').attr('idx', i);
			}).on('click', function(obj){
				var n = $(this).parent('li').attr('idx');
				var $tab = $(this).closest('.tab_wrap');
				var $tabTit = $tab.children('.tab_tit');
				var $tabCon = $tab.children('.tab_con_wrap').children('.tab_con');
				$(this).addClass('active').parent('li').siblings().find('a, button').removeClass('active');
				$tabCon.removeClass('active');
				$tabCon.eq(n).focus().addClass('active');
				tabActiveBar();
			});
		});
	}
}



//toggle ==============================//
function toggleBtn(){
	//toggle
	$('.toggle_wrap > .toggle_top .btn_toggle').on('click', function(){
		var $toggle = $(this).closest('.toggle_wrap');
		var $togCon = $toggle.children('.toggle_con')
		if($(this).hasClass('open')){
			$(this).removeClass('open').addClass('close').text('토글닫기');
			$togCon.stop().slideDown(500, 'easeInOutQuart', function(){
				$toggle.addClass('active');
			});
		} else if($(this).hasClass('close')){
			$(this).removeClass('close').addClass('open').text('토글열기');
			$togCon.stop().slideUp(500, 'easeInOutQuart', function(){
				$toggle.removeClass('active');
			});
		}
	});

	$('.toggle_sel_bx > .toggle_top a').on('click', function(e){
		e.preventDefault();
		e.stopPropagation();
	});

	//견적산출/3금융정보/견적서
	$('.toggle_sel_bx > .toggle_top').on('click', function(){
		var $toggle = $(this).closest('.toggle_sel_bx');

		if ($toggle.hasClass('type')) {
			t = $(this);
			toggleSelType(t)
		} else {
			if ($toggle.hasClass('on')) {
				$toggle.removeClass('on');
			} else {
				$toggle.addClass('on').siblings().removeClass('on');
			};
		};
	});

	//견적산출/4고객정보/견적서
	$('.toggle_sel_bx > .toggle_top .btn_toggle').on('click', function(e){
		var $toggle = $(this).closest('.toggle_sel_bx');
		var $togTop = $toggle.children('.toggle_top');
		var $togcon = $toggle.children('.toggle_con');
		var $togBtn = $togTop.find('.btn_toggle');

		if ($toggle.hasClass('type')) {
			t = $(this);
			toggleSelType(t)
		} else {
			if ($toggle.hasClass('active')) {
				$toggle.removeClass('active');
				$togBtn.removeClass('close').addClass('open').text('토글열기');
				$togcon.stop().slideUp(500, 'easeInOutQuart');
			} else {
				$toggle.addClass('active');
				$togBtn.removeClass('open').addClass('close').text('토글닫기');
				$togcon.stop().slideDown(500, 'easeInOutQuart');
			};
		}
	});
}
function toggleSelType(t){
	var $toggle = t.closest('.toggle_sel_bx');
	var $togTop = $toggle.children('.toggle_top');
	var $togcon = $toggle.children('.toggle_con');
	var $togBtn = $togTop.find('.btn_toggle');
	
	if ($toggle.hasClass('on')) {
		$toggle.removeClass('on active');
		$togBtn.removeClass('close').addClass('open').text('토글열기');
		$togcon.stop().slideUp(500, 'easeInOutQuart');
	} else {
		$toggle.addClass('on active').siblings().removeClass('on active');
		$togBtn.removeClass('open').addClass('close').text('토글닫기');
		$togcon.stop().slideDown(500, 'easeInOutQuart');
		$toggle.siblings().find('.btn_toggle').removeClass('close').addClass('open').text('토글열기');
		$toggle.siblings().children('.toggle_con').stop().slideUp(500, 'easeInOutQuart');
	};
}



//dim ==============================//
function createDim(){
	if ($('.dim').length < 1){
		$('body').css({'overflow' : 'hidden'});
		$(obj).before('<div class="dim"></div>');
	}
}
function removeDim(){
	$('body').css({'overflow' : ''});
	$('.dim').remove();
};



//레이어 팝업 ==============================//
function openPopup(obj){
	var scTop = $(window).scrollTop();
	$(obj).addClass('active').css({'top' : scTop});
	$('body').css({'overflow' : 'hidden'});
}
function closePopup(obj){
	$(obj).removeClass('active');
	$('body').css({'overflow' : ''});
}



//하단슬라이드 팝업 ==============================//
function openLayerBtm(){
	var pop = $('.layer_btm_wrap');
	obj = pop;
	createDim(pop);
	pop.slideDown(500, 'easeInOutQuart');
}
function closeLayerBtm(){
	$('.layer_btm_wrap').slideUp(300, 'easeInOutQuart', function(){
		$('body').css({'overflow' : ''});
		$(this).prev('.dim').remove();
	});
}



//하단고정영역 ==============================//
function fixedBtm(){
	if ($('.section_btm_fixed').length > 0){
		fixedBtmBodySet();
		fixedBtmPopupSet();

		if ($('.section_btm_fixed').hasClass('flexible')){
			fixedScroll();
			$('.section_btm_fixed.flexible .btn_wrap2').hide();
		}
		$('.section_btm_fixed .btn_toggle').on('click',function(){
			fixedBtmState('toggle');
		});
	}
}

function fixedBtmBodySet(){
	if ($('.contents .section_btm_fixed').length > 0){
		var btmFixedHgt = $('.contents .section_btm_fixed').innerHeight();
		$('.contents').css({'padding-bottom' : btmFixedHgt});
	};
}
function fixedBtmPopupSet(){
	if ($('.layer_contents .section_btm_fixed').length > 0){
		var btmFixedHgt = $('.layer_contents .section_btm_fixed').innerHeight();
		$('.layer_contents').css({'padding-bottom' : btmFixedHgt});
	};
}
function fixedBtmState(ev){
	var ev;
	var $fixedArea = $('.section_btm_fixed.flexible');
	var $prList = $fixedArea.find('.price_list');
	var $btWrap = $fixedArea.find('.btn_wrap2');
	
	if (ev == 'scroll'){
		if ($fixedArea.hasClass('btm')){
			$btWrap.slideDown();
		} else {
			if ($fixedArea.hasClass('active') == false){
				$btWrap.slideUp();
			}
		}
	} else if (ev == 'toggle'){
		if ($fixedArea.hasClass('active')){
			$fixedArea.removeClass('active');
			$prList.slideUp();
			if ($fixedArea.hasClass('btm') == false){
				$btWrap.slideUp();
			}
		} else {
			$fixedArea.addClass('active');
			$prList.slideDown();
			$btWrap.slideDown();
		}
	} else {
		if ($fixedArea.hasClass('active')){
			$fixedArea.removeClass('active');
			$btWrap.slideUp();
			$prList.slideUp();
		} else {
			$fixedArea.addClass('active');
			$prList.slideDown();
			$btWrap.slideDown();
		}
	}
}



//스크롤이벤트 ==============================//
function fixedScroll(){
	var lastScrollTop = 0;
	var didScroll = true;
	var dist = 80;
	var wHgt = Math.ceil($(window).height());

	//section_btm_fixed - 스크롤위치
	function fixedBtm(e){
		if (e){
			didScroll = false;
			$('.section_btm_fixed.flexible').addClass('btm');
			fixedBtmState('scroll');
		} else {
			didScroll = true;
			$('.section_btm_fixed.flexible').removeClass('btm');
			fixedBtmState('scroll');
		}
	}

	$(window).on('scroll', function(){
		var dHgt = Math.ceil($(document).height());
		var sTop = Math.ceil($(this).scrollTop());

		if (sTop >= dHgt - wHgt - dist && didScroll){
			fixedBtm(true)
		} else if (sTop < dHgt - wHgt - dist && didScroll == false){
			fixedBtm()
		}
		lastScrollTop = sTop;
	});

	$('.layer_wrap').on('scroll', function(){
		var headerHgt = Math.ceil($(this).children('.layer_header').height());
		var bodyHgt = Math.ceil($(this).children('.layer_container').height());
		var wrapHgt = headerHgt + bodyHgt;
		var sTop = Math.ceil($(this).scrollTop());

		if ($(this).hasClass('active')){
			if (sTop >= wrapHgt - wHgt - dist && didScroll){
				fixedBtm(true)
			} else if (sTop < wrapHgt - wHgt - dist && didScroll == false){
				fixedBtm()
			}
			lastScrollTop = sTop;
		}
	});
}
