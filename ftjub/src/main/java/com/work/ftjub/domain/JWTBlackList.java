package com.work.ftjub.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.util.Date;


@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "jwt_black_list_tbl")
public class JWTBlackList implements Serializable {

    @Id
    private String blackListedToken;
    @Column
    private Date expireDate;
}
