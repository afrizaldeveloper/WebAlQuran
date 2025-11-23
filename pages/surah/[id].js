import { Box, Text, Button } from "@chakra-ui/react";
import Link from "next/link";

export async function getServerSideProps({ params }) {
  try {
    const res = await fetch(`https://api.quran.gading.dev/surah/${params.id}`);

    if (!res.ok) return { notFound: true };

    const json = await res.json();
    const surah = json?.data ?? null;

    return {
      props: { surah },
    };
  } catch (error) {
    console.error("DETAIL ERROR:", error);
    return { notFound: true };
  }
}

export default function SurahPage({ surah }) {
  if (!surah)
    return <Box p="20px">Surah tidak ditemukan atau API error.</Box>;

  return (
    <Box p="20px">

      {/* TOMBOL KEMBALI */}
      <Link href="/surah" passHref>
        <Button colorScheme="teal" mb="20px">
          ← Kembali
        </Button>
      </Link>

      {/* Nama Surah */}
      <Text fontSize="2xl" fontWeight="bold">
        {surah?.name?.long ?? surah?.name?.transliteration?.id ?? "Nama tidak tersedia"}
      </Text>

      {/* Terjemahan Surah */}
      <Text mt="5px" fontStyle="italic">
        {surah?.translation?.id ?? "Terjemahan tidak tersedia"}
      </Text>

      {/* Total Ayat */}
      <Text mt="10px">
        Total Ayat: {surah?.numberOfVerses ?? "-"}
      </Text>

      <hr style={{ margin: "20px 0" }} />

      {/* Ayat */}
      {surah?.verses?.map((v) => (
        <Box key={v?.number?.inSurah} mb="25px">
          
          {/* Ayat Arab */}
          <Text fontSize="32px" dir="rtl">
            {v?.text?.arab ?? v?.text?.arabic ?? "Teks Arab tidak tersedia"}
          </Text>

          {/* Terjemahan */}
          <Text mt="10px">
            {v?.translation?.id ?? "Terjemahan tidak tersedia"}
          </Text>

        </Box>
      ))}
    </Box>
  );
}
