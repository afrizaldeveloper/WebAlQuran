import Head from "next/head";
import { useState, useEffect } from "react";
import { Box, Text, useColorMode } from "@chakra-ui/react";
import PageHeader from "@/components/PageHeader";
import SurahList from "@/components/SurahList";
import SearchInput from "@/components/SearchInput";
import BackToTop from "@/components/BackToTop";

export default function Surah() {
  const { colorMode } = useColorMode();
  const [allSurahList, setAllSurahList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSurah() {
      try {
        console.log("Fetching API...");
        
        // 🔥 API PALING STABIL
        const res = await fetch("https://api.quran.gading.dev/surah");

        console.log("Status:", res.status);

        const json = await res.json();
        console.log("JSON:", json);

        // 🔥 Perbaikan: API gading.dev mengembalikan json.data (bukan json.data.data)
        setAllSurahList(json.data || []);
      } catch (e) {
        console.error("FETCH ERROR:", e);
      } finally {
        setLoading(false);
      }
    }

    loadSurah();
  }, []);

  const surahList = allSurahList.filter((surah) =>
    surah.name.transliteration.id
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Head>
        <title>Daftar Surah Al-Quran | Afrizal Developer</title>
      </Head>

      <PageHeader title="Daftar Surah" goBack />

      <Box px="15px" pt="20px">
        <SearchInput
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Cari surah..."
        />

        {loading && (
          <Text
            fontSize="14px"
            mt="20px"
            color={colorMode === "dark" ? "gray.200" : "gray.600"}
          >
            Memuat daftar surah...
          </Text>
        )}

        {!loading && surahList.length === 0 && (
          <Text
            fontSize="14px"
            mt="20px"
            color={colorMode === "dark" ? "gray.200" : "gray.600"}
          >
            Surah yang anda cari tidak ditemukan!
          </Text>
        )}

        <SurahList items={surahList} />
      </Box>

      <BackToTop />
    </>
  );
}
