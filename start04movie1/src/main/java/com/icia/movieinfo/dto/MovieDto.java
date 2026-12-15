package com.icia.movieinfo.dto;

import lombok.Data;

@Data
public class MovieDto {
    private int m_code;
    private String m_name;
    private String m_director;
    private String m_nation;
    private String m_genre;
    private String m_actor;
    private String m_open;
    private String m_synopsis;
    private String p_oriname;
    private String p_sysname;
}
