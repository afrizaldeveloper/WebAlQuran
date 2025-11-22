import Head from "next/head";
import { useState } from "react";
import { Box, Text, useColorMode } from "@chakra-ui/react";
import PageHeader from "@/components/PageHeader";
import SearchInput from "@/components/SearchInput";
import SurahList from "@/components/SurahList";

function JuzAmma({ allSurahList }) {
  const [searchTerm, setSearchTerm] = useState("");
  const { colorMode } = useColorMode();

  const surahList = allSurahList.filter((surah) =>
    surah.name.transliteration.id
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Head>
        <title>Al-Quran Juz 30 (Juz Amma)</title>
        <meta
          name="description"
          content="Al-Qur'an Juz 30 beserta Terjemahan Bahasa Indonesia"
        />
      </Head>

      <PageHeader title="Juz Amma" goBack />

      <Box px="15px" pt="20px" as="main">
        <SearchInput
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Cari surah di Juz Amma..."
        />

        {surahList.length === 0 && (
          <Text
            fontSize="14px"
            color={colorMode === "dark" ? "gray.200" : "gray.600"}
            mt="20px"
          >
            Surah yang anda cari tidak ditemukan!
          </Text>
        )}

        <SurahList items={surahList} />
      </Box>
    </>
  );
}

export default JuzAmma;


export async function getStaticProps() {
  try {
    // API stabil
    const res = await fetch("https://api.quran.gading.dev/surah", {
      timeout: 7000, // biar gak nunggu lama
    });

    if (!res.ok) {
      console.warn("API tidak merespon, gunakan fallback.");
      return {
        props: { allSurahList: [] },
        revalidate: 60,
      };
    }

    const resultJson = await res.json();

    const allSurahList = (resultJson.data || []).filter(
      (s) => s.number >= 78
    );

    return {
      props: { allSurahList },
      revalidate: 60,
    };
  } catch (error) {
    console.error("FETCH ERROR:", error);

    return {
      props: { allSurahList: [] }, // fallback aman
      revalidate: 60,
    };
  }
}
