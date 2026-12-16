package com.catane.gather.controller;

import com.catane.gather.dto.GatherResponse;
import com.catane.gather.repository.GatherRepository;
import com.catane.gather.service.CreditService;
import com.catane.gather.service.GatherService;
import com.google.zxing.BarcodeFormat;
import com.google.zxing.EncodeHintType;
import com.google.zxing.client.j2se.MatrixToImageWriter;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.ByteArrayOutputStream;
import java.util.Map;
import java.util.concurrent.TimeUnit;

@RestController
@RequestMapping("/api/public/gathers")
public class PublicGatherController {

    private final GatherService gatherService;
    private final GatherRepository gatherRepository;
    private final CreditService creditService;

    public PublicGatherController(GatherService gatherService,
                                  GatherRepository gatherRepository,
                                  CreditService creditService) {
        this.gatherService = gatherService;
        this.gatherRepository = gatherRepository;
        this.creditService = creditService;
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "ok"));
    }

    @GetMapping("/pricing")
    public ResponseEntity<Map<String, Object>> pricing() {
        return ResponseEntity.ok(creditService.getPricingConfig());
    }

    @GetMapping("/{slug}")
    public ResponseEntity<GatherResponse> getPublicGather(@PathVariable String slug) {
        GatherResponse gather = gatherService.getPublicGatherBySlug(slug);
        return ResponseEntity.ok(gather);
    }

    @GetMapping(value = "/{slug}/qr", produces = MediaType.IMAGE_PNG_VALUE)
    public ResponseEntity<byte[]> getPublicGatherQr(@PathVariable String slug,
                                                    @RequestParam(required = false) String url) {
        if (!gatherRepository.existsBySlug(slug)) {
            return ResponseEntity.notFound().build();
        }
        String targetUrl = (url != null && (url.startsWith("http://") || url.startsWith("https://")))
                ? url.trim()
                : "https://catane.in/g/" + slug;

        try {
            QRCodeWriter writer = new QRCodeWriter();
            BitMatrix bitMatrix = writer.encode(
                    targetUrl,
                    BarcodeFormat.QR_CODE,
                    320,
                    320,
                    Map.of(EncodeHintType.MARGIN, 1)
            );
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            MatrixToImageWriter.writeToStream(bitMatrix, "PNG", out);

            return ResponseEntity.ok()
                    .cacheControl(CacheControl.maxAge(1, TimeUnit.DAYS).cachePublic())
                    .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"gather-qr-" + slug + ".png\"")
                    .contentType(MediaType.IMAGE_PNG)
                    .body(out.toByteArray());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
