package com.icia.movieinfo.controller;

import com.icia.movieinfo.dto.MovieDto;
import com.icia.movieinfo.service.MovieService;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.ModelAndView;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.List;
import java.util.logging.Logger;

@Controller
public class MovieController {
    private static final Logger log = Logger.getLogger(MovieController.class.getName());

    @Autowired
    private MovieService mServ;

    @GetMapping("/")
    public ModelAndView getList(Integer pageNum, HttpSession session) {
        log.info("getList()");
        return this.mServ.getMovieList(pageNum, session);
    }

    @GetMapping("writeFrm")
    public String writeFrm() {
        log.info("writeFrm()");
        return "writeFrm";
    }

    @PostMapping("writeProc")
    public String writeProc(@RequestPart(value = "files", required = false) List<MultipartFile> files,
                            MovieDto movie,
                            HttpSession session,
                            RedirectAttributes rttr) {
        log.info("writeProc()");
        return this.mServ.insertMovie(files, movie, session, rttr);
    }

    @GetMapping("detail")
    public ModelAndView detail(Integer m_code) {
        log.info("detail()");
        ModelAndView mv = this.mServ.getMovie(m_code);
        mv.setViewName("detail");
        return mv;
    }

    @GetMapping("updateFrm")
    public ModelAndView updateFrm(Integer m_code) {
        log.info("updateFrm()");
        ModelAndView mv = this.mServ.getMovie(m_code);
        mv.setViewName("updateFrm");
        return mv;
    }

    @PostMapping("updateProc")
    public String updateProc(@RequestPart(value = "files", required = false) List<MultipartFile> files,
                             MovieDto movie,
                             HttpSession session,
                             RedirectAttributes rttr) {
        log.info("updateProc()");
        return this.mServ.movieUpdate(files, movie, session, rttr);
    }

    @GetMapping("delete")
    public String deleteProc(Integer m_code) {
        this.mServ.movieDelete(m_code);
        return "redirect:/?pageNum=1";
    }
}
