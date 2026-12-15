package com.icia.movieinfo.config;

import jakarta.servlet.ServletContext;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.io.File;
import java.nio.file.Path;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Autowired
    private ServletContext servletContext;

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/images/**")
                .addResourceLocations("classpath:/static/images/");
        registry.addResourceHandler("/css/**")
                .addResourceLocations("classpath:/static/css/");

        String upload = Path.of(System.getProperty("user.dir"), "upload").toUri().toString();
        String real = servletContext.getRealPath("/");
        if (real == null) {
            registry.addResourceHandler("/upload/**").addResourceLocations(upload);
            return;
        }
        String realUpload = new File(real, "upload").toURI().toString();
        registry.addResourceHandler("/upload/**").addResourceLocations(upload, realUpload);
    }
}
