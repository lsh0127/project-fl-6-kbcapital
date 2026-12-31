
$(window).on('load', function(){
	sectionFixedBtm();
	estimateHgt();
	//tabTy1Set();

	layerTab();
	toggleMenu();
	checkBtn();
	toggleBtn();
	resetForm();
});

$(function(){
	/*
	$('.tooltip_bx').on({
		mouseenter : function(e){
			e.preventDefault();
			var posX = $(this).offset().left;
			var posY = $(this).offset().top;
			var scrT = $(window).scrollTop();
			var $btn = $(this).find('.tooltip_btn');
			var $btnTxt = $(this).find('.tooltip_btn').text();
			
			$btn.after('<span class="tooltip_layer">'+$btnTxt+'</span>')
			$(this).find('.tooltip_layer').show().css({'left' : posX, 'top' : posY - scrT});
			//$(this).next('.layer_tooltip').css({'left' : e.clientX, 'top' : e.clientY});
		},
		mouseleave : function(){
			$(this).find('.tooltip_layer').remove()
		}
	});
	*/
});



/***********************************************
	* 함수
************************************************/

//tab : Ty1Set
function tabTy1Set(){
	$('.tab_wrap.ty1').each(function(){
		var $btn = $(this).children('.tab_tit').find('li');
		var len = $btn.length;
		if(len > 2){
			$btn.css({'width' : 100/len + '%'});
		}
	});
}

//tab : event
function layerTab(){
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
		});
	});
}

//button - check
function checkBtn(){
	$('.list_chk_btn a').on('click', function(){
		if($(this).hasClass('active')){
			$(this).removeClass('active');
		} else {
			$(this).addClass('active');
		}
	});
}

//button - toggle
function toggleBtn(){
	$('.list_tog_btn a').on('click', function(){
		var $btns = $(this).parent('li').siblings().find('a');
		$(this).addClass('active');
		$btns.removeClass('active');
	});
	$('.list_tog_btn a').find('a, button').on('click', function(e){
		e.stopPropagation();
	});
}

function toggleMenu(){
	$('.toggle_wrap > .toggle_top .btn_toggle').on('click', function(){
		t = $(this);
		var state;
		if(t.hasClass('open')){
			state = 'open';
			toggleWrap(t, state);
		} else if(t.hasClass('close')){
			state = 'close';
			toggleWrap(t, state);
		};
	});
	
	$('.toggle_part .btn_toggle').on('click', function(){
		t = $(this);
		var state;
		if(t.hasClass('open')){
			state = 'open';
			togglePart(t, state);
		} else if(t.hasClass('close')){
			state = 'close';
			togglePart(t, state);
		};
	});
	
	$('.toggle_wrap > .toggle_top .btn_toggle_open').on('click', function(){
		var state = 'open';
		toggleWrap(t, state);
	});
}

//로그인 input 지우기
function resetForm(){
	$('.inp_row > .btn_ic_del').on('click',function(){
		$(this).siblings().val('').focus();
	});
}

function getScrollbarWidth() {
	//console.log(window.innerWidth + " . " + document.documentElement.clientWidth);
	return window.innerWidth - document.documentElement.clientWidth;
}

//toggleWrap
function toggleWrap(t, state){
	var $toggle = t.closest('.toggle_wrap');
	var $togBtn = $toggle.children('.toggle_top').find('.btn_toggle');
	var $carSum = $toggle.children('.toggle_top').find('.selected_sum_wrap');
	var $initViewBx = $toggle.children('.toggle_top').find('.init_view_bx');
	var $togCon = $toggle.children('.toggle_con');

	if(state === 'open'){
		$togBtn.removeClass('open').addClass('close').text('토글닫기');
		$togCon.stop().slideDown(500, 'easeInOutQuart', function(){
			$toggle.addClass('active');
		});
		if($carSum.length > 0){
			$carSum.animate({'padding-bottom' : '14px'});
		}
		if($toggle.hasClass('init')){
			$initViewBx.slideUp(500);
		}
	} else if(state === 'close'){
		$togBtn.removeClass('close').addClass('open').text('토글열기');
		$togCon.stop().slideUp(500, 'easeInOutQuart', function(){
			$toggle.removeClass('active');
		});
		if($carSum.length > 0){
			$carSum.animate({'padding-bottom' : ''});
		}
		if($toggle.hasClass('init')){
			$initViewBx.slideDown(500);
		}
	}
}

//togglePart
function togglePart(t, state){
	var $toggle = t.closest('.toggle_part');
	var $togBtn = $toggle.find('.btn_toggle');
	var $togCon = $toggle.find('.part_hide');

	if(state === 'open'){
		$togBtn.removeClass('open').addClass('close');
		$togCon.show();
	} else if(state === 'close'){
		$togBtn.removeClass('close').addClass('open');
		$togCon.hide();
	}
}

// 하단고정영역
function sectionFixedBtm(){
	var $fixedBtm = $('.section_btm_fixed');
	if($fixedBtm.length > 0){
		var objHgt = $fixedBtm.innerHeight();
		var conPdBtm = parseInt($('.contents').css('padding-bottom'));
		var footerHgt1 = $('#footer').innerHeight();
		var footerHgt2 = $('.footer').innerHeight();
		//console.log(objHgt, conPdBtm, footerHgt1, footerHgt2);
		$('.contents').css({'margin-bottom' : objHgt - conPdBtm - footerHgt1 - footerHgt2 + 10});
	}
}

// 견적서비교 - 견적서 기본높이값
function estimateHgt(){
	var $obj = $('.estimate_prep_wrap .estimate_wrap');
	var $target = $obj.siblings('.estimate_wrap.empty');
	var objHgt = $obj.innerHeight();
	$target.css({'height' : objHgt});
}

function openPopup(obj){
	var wdh = $(obj).innerWidth();
	var hgt = $(obj).innerHeight();
	$(obj).css({'margin-top' : -hgt / 2 , 'margin-left' : -wdh / 2}).show();
	$(obj).before('<div class="dim"></div>');
	$('body').css({'margin-right': getScrollbarWidth()});
	$('.header').css({'padding-right': getScrollbarWidth()});
	$('body').css({'overflow' : 'hidden'});

	$(obj).find('.btnClosePop').on('click', function(){
		closePopup(obj)
	});
}

function closePopup(obj){
	$(obj).hide();
	$('.dim').remove();
	$('body').css({'margin-right': ''});
	$('.header').css({'padding-right': ''});
	$('body').css({'overflow' : ''});
}
