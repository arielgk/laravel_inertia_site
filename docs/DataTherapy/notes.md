https://greensock.com/forums/topic/27501-equivalent-approach-of-drawing-an-svg-without-the-drawsvgplugin/

1.  Calling <path>.getTotalLength() in IE locks the repaint area of the stroke to whatever its current dimensions are on that frame/tick.
2.  Firefox will throw an error if you try calling getBBox() on an element that isn't visible (which you may need to do to calculate the length for normal shape elements like <rect>, <line>, etc. - DrawSVGPlugin works on all those shapes so you don't have to use a <path>)
3.  Microsoft Edge has a bug that causes it not to redraw the path correctly if the stroke-linecap is anything other than "butt" (like "round") and it doesn't match the stroke-linejoin.
4.  Firefox doesn't always return an accurate getTotalLength(), causing things to be a bit short at times.
5.  Some browsers render artifacts if dash is 0.
6.  When the element has vector-effect="non-scaling-stroke" and the SVG is resized (like on a window resize), it actually changes the length of the stroke! DrawSVGPlugin can automatically adjust.
7.  A bug in Safari causes strokes with rounded ends to still show initially when they shouldn't.
8.  You can't getTotalLength() on other shapes besides a <path> (like a <rect>, <circle>, <line>, etc.
9.  IE and Firefox have some bugs that cause <path>.getTotalLength() not to work properly.

My advice would be the same as [@ZachSaucier](https://greensock.com/profile/18404-zachsaucier/)'s advice. Join Club GreenSock and save a bunch of time and frustration.




simple dash animation with css
![[Pasted image 20220212041515.png]]
https://gist.github.com/veltman/e23c36540c7e89f774d5c663090933c7