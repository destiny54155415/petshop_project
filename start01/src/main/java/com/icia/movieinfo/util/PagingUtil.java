package com.icia.movieinfo.util;

public class PagingUtil {
    private final int maxNum;
    private final int pageNum;
    private final int listCnt;
    private final int pageCnt;

    public PagingUtil(int maxNum, int pageNum, int listCnt, int pageCnt) {
        this.maxNum = maxNum;
        this.pageNum = pageNum;
        this.listCnt = listCnt;
        this.pageCnt = pageCnt;
    }

    public String makePaging() {
        StringBuffer sb = new StringBuffer();
        int totalPage = this.maxNum % this.listCnt > 0 ? this.maxNum / this.listCnt + 1 : this.maxNum / this.listCnt;
        if (totalPage == 0) {
            return "";
        }
        int curGroup = this.pageNum % this.pageCnt > 0 ? this.pageNum / this.pageCnt + 1 : this.pageNum / this.pageCnt;
        int start = curGroup * this.pageCnt - (this.pageCnt - 1);
        int end = curGroup * this.pageCnt >= totalPage ? totalPage : curGroup * this.pageCnt;
        if (start != 1) {
            sb.append("<a class='pno' href='./?pageNum=").append(start - 1).append("'>");
            sb.append("◀</a>");
        }
        for (int i = start; i <= end; i++) {
            if (this.pageNum != i) {
                sb.append("<a class='pno' href='./?pageNum=").append(i).append("'>");
                sb.append(i).append("</a>");
            } else {
                sb.append("<font class='pno'>");
                sb.append(i).append("</font>");
            }
        }
        if (end != totalPage) {
            sb.append("<a class='pno' href='./?pageNum=").append(end + 1).append("'>");
            sb.append("▶</a>");
        }
        return sb.toString();
    }
}
