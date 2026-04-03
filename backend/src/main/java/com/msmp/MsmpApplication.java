package com.msmp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class MsmpApplication {

	public static void main(String[] args) {
		SpringApplication.run(MsmpApplication.class, args);
	}

}
