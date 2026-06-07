package com.fooddelivery.backend.service;

import org.springframework.stereotype.Service;

@Service
public class FuzzySearchService {

    public String normalize(String s) {
        if (s == null) return "";
        return s.toLowerCase().trim().replaceAll("\\s+", " ");
    }

    public int levenshtein(String a, String b) {
        a = a == null ? "" : a;
        b = b == null ? "" : b;
        int[] costs = new int[b.length() + 1];
        for (int j = 0; j < costs.length; j++) costs[j] = j;
        for (int i = 1; i <= a.length(); i++) {
            costs[0] = i;
            int nw = i - 1;
            for (int j = 1; j <= b.length(); j++) {
                int cj = Math.min(1 + Math.min(costs[j], costs[j - 1]),
                        a.charAt(i - 1) == b.charAt(j - 1) ? nw : nw + 1);
                nw = costs[j];
                costs[j] = cj;
            }
        }
        return costs[b.length()];
    }

    public boolean match(String query, String target) {
        if (query == null || target == null) return false;
        String q = normalize(query).replaceAll("[^a-z0-9 ]", "");
        String t = normalize(target).replaceAll("[^a-z0-9 ]", "");
        if (t.contains(q) || t.equals(q)) return true;

        String[] qtokens = q.split(" ");
        for (String qt : qtokens) {
            if (qt.length() < 2) continue;
            if (t.contains(qt)) return true;

            int dist = levenshtein(qt, t);
            double rel = (double) dist / Math.max(qt.length(), t.length());
            if (rel < 0.35) return true;

            String[] twords = t.split(" ");
            for (String tw : twords) {
                int d2 = levenshtein(qt, tw);
                double r2 = (double) d2 / Math.max(qt.length(), tw.length());
                if (r2 < 0.35) return true;
            }
        }

        int d = levenshtein(q, t);
        double r = (double) d / Math.max(q.length(), t.length() == 0 ? 1 : t.length());
        return r < 0.30;
    }
}
