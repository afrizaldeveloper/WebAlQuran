import { Box, Text } from "@chakra-ui/react";

export async function getServerSideProps({ params }) {
  try {
    const res = await fetch(`https://api.quran.gading.dev/surah/${params.id}`);

    if (!res.ok) {
      return { notFound: true };
    }

    const json = await res.json();
    const data = json.data;

    return {
      props: { surah: data },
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
      {/* NAMA SURAH */}
      <Text fontSize="2xl" fontWeight="bold">
        {surah.name_translations.id}
      </Text>

      {/* ARAB */}
      <Text mt="5px" fontSize="28px" fontWeight="bold">
        {surah.name}
      </Text>

      {/* TOTAL AYAT */}
      <Text mt="10px">Total Ayat: {surah.number_of_ayah}</Text>

      <hr style={{ margin: "20px 0" }} />

      {/* AYAT */}
      {surah.ayahs.map((v) => (
        <Box key={v.number} mb="25px">
          <Text fontSize="32px" dir="rtl">
            {v.arab}
          </Text>
          <Text mt="10px">{v.translation_id}</Text>
        </Box>
      ))}
    </Box>
  );
}
