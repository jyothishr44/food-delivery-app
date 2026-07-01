package com.jyothish.OnlineFoodOrderingSystem.entities;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "payments")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long paymentId;

    private double amount;

    private String paymentMethod;

    private String paymentStatus;

    @OneToOne
    @JoinColumn(name = "order_id")
    private Order order;
}
