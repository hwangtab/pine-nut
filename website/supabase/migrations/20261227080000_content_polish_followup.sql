-- 후속 개선 (2026-12-27)
-- - 홈 통계 라벨에 집회 횟수 기준 명시
-- - 홈 최신 업데이트 띠를 편집 가능한 page_content 키로 등록
-- - 영상 뉴스 2건 원문 URL 정리(페이스북 리다이렉트·추적 파라미터 제거) 및 본문 보강

UPDATE public.page_content SET value = $q$[{"number":"2019년~","label":"투쟁 시작"},{"number":"690여 회","label":"정기 집회 (공동대책위 기준, 2026.12)"},{"number":"148개+","label":"연대 단체"},{"number":"약 11만 1,999그루","label":"상부댐과 하부댐으로 사라질 나무"}]$q$, updated_at = now() WHERE content_key = 'home.stats.items';

INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ('home.hero.latestUpdate', 'text', $q$2026.12.14 하부댐 예정지 벌목 재개$q$, 'home', 'hero')
ON CONFLICT (content_key) DO UPDATE SET value = EXCLUDED.value, updated_at = now();

UPDATE public.news SET content = $q$2026. 7. 16.  #양수발전소
#홍천군화촌면풍천리 #양수발전소
2026년 7월 16일 방송

영상 앞부분에 풍천리 이야기 탐사보도 내용이 나옵니다.

춘천MBC는 7월 16일 방송에서 제705차 강원생명평화기도회와 열아홉 번째 '우리가 나무다' 행동 현장을 함께 취재했습니다. 방송은 2019년 사업 결정 이후 8년째 이어지는 주민들의 반대 이유와 일상을 담았고, 마을회관과 잣나무 숲, 기도회 현장의 목소리를 전했습니다.$q$, source_url = $q$https://youtu.be/GTG3h0peq0c$q$, updated_at = now() WHERE slug = $q$news-2026-07-16-frgtc2$q$;

UPDATE public.news SET content = $q$https://youtu.be/l_vkkHb-nx0

지난 7월 4일 김성환 기후에너지환경부장관은 잣나무숲을 지키기 위해 8년째 양수발전소 반대 투쟁을 해오고 있는 강원도 홍천군 풍천리 주민들을 찾아가서 만났습니다. 그 자리에서 김성환 장관은 "이곳은 양수발전소가 들어오면 안 될 지역 같다"며 한 달 동안 양수발전소 추진 과정에서의 위법성 여부를 살펴보겠다고 약속했습니다.

주민들은 김성환 장관의 말에 큰 위로를 얻고 검토 결과에 대해 많은 기대를 안고 한 달을 기다렸습니다. 그러나,  8월 5일, 한강홍수통제소에서 주민들과 다시 만난 김성환 장관은 주민들의 기대를 저버리는 태도를 보여 충격을 안겨주었습니다.

새알미디어가 풍천리 주민들과 김성환 장관의 두 차례 만남, 그리고 장관의 배신(?)에도 불구하고 더 큰 결의를 다지는 주민들과 연대자들의 모습을 영상에 담았습니다.$q$, source_url = $q$https://youtu.be/l_vkkHb-nx0$q$, updated_at = now() WHERE slug = $q$news-2026-08-20-mepc3c$q$;
