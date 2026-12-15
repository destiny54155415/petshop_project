package com.icia.movieinfo.service;

import com.icia.movieinfo.dao.MovieDao;
import com.icia.movieinfo.dto.MovieDto;
import com.icia.movieinfo.util.PagingUtil;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.ModelAndView;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.io.File;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.List;
import java.util.logging.Logger;

@Service
public class MovieService {
    private static final Logger log = Logger.getLogger(MovieService.class.getName());

    @Autowired
    private MovieDao mDao;

    private final int listCnt = 5;

    public ModelAndView getMovieList(Integer pageNum, HttpSession session) {
        log.info("getMovieList()");
        if (pageNum == null) {
            pageNum = 1;
        }
        HashMap<String, Integer> pmap = new HashMap<>();
        pmap.put("pageNum", (pageNum - 1) * this.listCnt);
        pmap.put("listCnt", (pageNum - 1) * this.listCnt + this.listCnt);
        List<MovieDto> mList = this.mDao.getMovieList(pmap);
        ModelAndView mv = new ModelAndView();
        mv.addObject("mList", mList);
        mv.addObject("paging", getPaging(pageNum));
        session.setAttribute("pageNum", pageNum);
        mv.setViewName("list");
        return mv;
    }

    private String getPaging(Integer pageNum) {
        int maxNum = this.mDao.cntMovie();
        PagingUtil paging = new PagingUtil(maxNum, pageNum, this.listCnt, 5);
        return paging.makePaging();
    }

    public String insertMovie(List<MultipartFile> files, MovieDto movie, HttpSession session, RedirectAttributes rttr) {
        log.info("insertMovie()");
        String msg;
        String view;
        try {
            if (hasFile(files)) {
                fileUpload(files, movie);
            }
            this.mDao.movieInsert(movie);
            view = "redirect:/?pageNum=1";
            msg = "작성 성공";
        } catch (Exception e) {
            e.printStackTrace();
            view = "redirect:writeFrm";
            msg = "작성 실패";
        }
        rttr.addFlashAttribute("msg", msg);
        return view;
    }

    public ModelAndView getMovie(Integer m_code) {
        log.info("getMovie()");
        ModelAndView mv = new ModelAndView();
        mv.addObject("movie", this.mDao.movieSelect(m_code));
        return mv;
    }

    public String movieUpdate(List<MultipartFile> files, MovieDto movie, HttpSession session, RedirectAttributes rttr) {
        log.info("movieUpdate()");
        String msg;
        String view;
        String poster = movie.getP_sysname();
        try {
            if (hasFile(files)) {
                fileUpload(files, movie);
            }
            this.mDao.movieUpdate(movie);
            if (poster != null && hasFile(files)) {
                fileDelete(poster);
            }
            view = "redirect:detail?m_code=" + movie.getM_code();
            msg = "수정 성공";
        } catch (Exception e) {
            e.printStackTrace();
            view = "redirect:updateFrm?m_code=" + movie.getM_code();
            msg = "수정 실패";
        }
        rttr.addFlashAttribute("msg", msg);
        return view;
    }

    public void movieDelete(Integer m_code) {
        MovieDto movie = this.mDao.movieSelect(m_code);
        this.mDao.movieDelete(m_code);
        if (movie != null && movie.getP_sysname() != null) {
            try {
                fileDelete(movie.getP_sysname());
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
    }

    private boolean hasFile(List<MultipartFile> files) {
        return files != null && !files.isEmpty() && files.get(0) != null
                && files.get(0).getOriginalFilename() != null
                && !files.get(0).getOriginalFilename().isBlank();
    }

    private void fileUpload(List<MultipartFile> files, MovieDto movie) throws Exception {
        log.info("fileUpload()");
        File folder = uploadDir();
        if (!folder.isDirectory() && !folder.mkdirs()) {
            throw new IllegalStateException("upload folder was not created");
        }
        MultipartFile mf = files.get(0);
        String oriname = mf.getOriginalFilename();
        int dot = oriname.lastIndexOf('.');
        String ext = dot >= 0 ? oriname.substring(dot) : "";
        String sysname = System.currentTimeMillis() + ext;
        mf.transferTo(new File(folder, sysname));
        movie.setP_oriname(oriname);
        movie.setP_sysname(sysname);
    }

    private void fileDelete(String poster) throws Exception {
        log.info("fileDelete()");
        File file = new File(uploadDir(), poster);
        if (file.exists() && !file.delete()) {
            log.warning("poster was not deleted: " + file.getAbsolutePath());
        }
    }

    private File uploadDir() {
        return Path.of(System.getProperty("user.dir"), "upload").toFile();
    }
}
