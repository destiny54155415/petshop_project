package com.icia.movieinfo;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.web.servlet.MockMvc;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.not;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.redirectedUrl;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class Start01ApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void listShowsSeededMovies() throws Exception {
        mockMvc.perform(get("/"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("국제시장")))
                .andExpect(content().string(containsString("명량")));
        mockMvc.perform(get("/").param("pageNum", "2"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("기생충")))
                .andExpect(content().string(containsString("올드보이")));
    }

    @Test
    void detailShowsSynopsis() throws Exception {
        mockMvc.perform(get("/detail").param("m_code", "1"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("봉준호")));
    }

    @Test
    void writeAndDeleteMovie() throws Exception {
        mockMvc.perform(multipart("/writeProc")
                        .file(new MockMultipartFile("files", "", "application/octet-stream", new byte[0]))
                        .param("m_name", "테스트영화")
                        .param("m_director", "테스터")
                        .param("m_actor", "배우")
                        .param("m_nation", "한국")
                        .param("m_genre", "테스트")
                        .param("m_open", "2026-01-01")
                        .param("m_synopsis", "검증용"))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/?pageNum=1"));

        String html = mockMvc.perform(get("/"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("테스트영화")))
                .andReturn()
                .getResponse()
                .getContentAsString();

        Matcher matcher = Pattern.compile("m_code=(\\d+)\">테스트영화").matcher(html);
        assertTrue(matcher.find());

        mockMvc.perform(get("/delete").param("m_code", matcher.group(1)))
                .andExpect(status().is3xxRedirection());

        mockMvc.perform(get("/"))
                .andExpect(status().isOk())
                .andExpect(content().string(not(containsString("테스트영화"))));
    }
}
