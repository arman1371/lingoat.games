import { vocabList } from '../builders';
import {
  activity,
  cards,
  g,
  meta,
  q,
  qs,
  say,
  sent,
  tf,
  unitEn,
  vocabGames,
  you,
  type UnitContent,
} from '../en-a1-1/helpers';

const U = 'en-c1-2-conditionals';

const climateList = vocabList(U, 'اقلیم، منابع و خطرهای زیست‌محیطی', [
  ['aquifer', 'سفره‌ی آب زیرزمینی', '💧'],
  ['wetland', 'تالاب', '🌿'],
  ['glacier', 'یخچال طبیعی', '🧊'],
  ['drought', 'خشکسالی', '🏜️'],
  ['deforestation', 'جنگل‌زدایی', '🪓'],
  ['emissions', 'گازهای آلاینده', '🏭'],
  ['erosion', 'فرسایش خاک و ساحل', '🌊'],
  ['reservoir', 'مخزن آب، سد', '🏞️'],
  ['wildfire', 'آتش‌سوزی جنگلی', '🔥'],
  ['rationing', 'سهمیه‌بندی', '⚖️'],
  ['subsidy', 'یارانه', '💶'],
  ['permafrost', 'خاک همیشه یخ‌زده', '❄️'],
]);

const policyList = vocabList(U, 'توافق، پیشگیری و شرط‌ها', [
  ['treaty', 'معاهده‌ی بین‌المللی', '📜'],
  ['ratify', 'تصویب رسمی کردن', '✅'],
  ['accord', 'توافق‌نامه', '🤝'],
  ['envoy', 'فرستاده‌ی ویژه', '🧳'],
  ['mitigate', 'کاهش دادن شدت آسیب', '🛡️'],
  ['evacuate', 'تخلیه‌ی اضطراری کردن', '🚨'],
  ['regulator', 'نهاد ناظر', '🏛️'],
  ['grid', 'شبکه‌ی برق و انرژی', '⚡'],
  ['enforcement', 'اجرای قانونی', '⚖️'],
  ['contingent', 'مشروط به', '🔀'],
  ['threshold', 'آستانه‌ی بحرانی', '📏'],
  ['halt', 'متوقف کردن', '🛑'],
]);

const all = [...climateList, ...policyList];

export const conditionals: UnitContent = {
  unit: unitEn({
    id: U,
    levelId: 'en-c1-2',
    order: 4,
    title: 'Beyond If',
    subtitle:
      'شرطی فراتر از if: but for، were it not for، on condition that، if + will/would و even if در برابر only if',
    emoji: '🌍',
    goals: [
      'با but for، without، were it not for و had it not been for شرط‌های قوی بسازم',
      'از supposing، assuming، on condition that و in the event of در بحث‌های اقلیمی استفاده کنم',
      'استثناهای if + will/would و if + should را برای ادب، میل و احتمال اندک به کار ببرم',
      'تفاوت whether or not، even if و only if (به‌همراه وارونگی) را دقیق رعایت کنم',
    ],
    grammar: [
      'but for, without, supposing, assuming, on condition that, in the event of, were it not for, had it not been for',
      'if + will/would, if + should, whether or not, even if vs only if',
    ],
    vocabFields: ['اقلیم، منابع و خطرهای زیست‌محیطی', 'توافق، پیشگیری و شرط‌ها'],
  }),
  vocab: all,
  activities: [
    ...vocabGames(U, 'climate-global', {
      a: {
        title: 'اقلیم، منابع و خطرهای زیست‌محیطی',
        description: 'واژگان تخصصی تغییرات اقلیمی و منابع طبیعی.',
        words: climateList,
      },
      b: {
        title: 'توافق، پیشگیری و شرط‌ها',
        description: 'واژگان دیپلماسی اقلیمی و مدیریت بحران.',
        words: policyList,
      },
      listen: [
        'aquifer',
        'glacier',
        'drought',
        'deforestation',
        'erosion',
        'reservoir',
        'mitigate',
        'evacuate',
      ],
      spell: [
        ['unscramble', 'aquifer', 'سفره‌ی آب زیرزمینی', '💧'],
        ['unscramble', 'glacier', 'یخچال طبیعی', '🧊'],
        ['type', 'drought', 'خشکسالی', '🏜️'],
        ['type', 'mitigate', 'کاهش دادن شدت آسیب', '🛡️'],
        ['type', 'reservoir', 'مخزن آب، سد', '🏞️'],
        ['type', 'ratify', 'تصویب رسمی کردن', '✅'],
      ],
    }),

    activity(
      U,
      'sort-conditionals',
      'sortit',
      meta(
        'گروه اسمی یا جمله‌واره‌ی کامل؟',
        'تشخیص بده هر ساختار شرطی بعد از خودش اسم می‌گیرد یا جمله‌ی کامل.',
        ['grammar', 'en-c12-conditional-alternatives'],
        1,
        3,
      ),
      {
        instruction: 'این عبارت شرطی با گروه اسمی می‌آید یا با جمله‌واره‌ی کامل؟',
        buckets: [
          { id: 'noun-phrase', label: '+ گروه اسمی', emoji: '📦' },
          { id: 'clause', label: '+ جمله‌واره‌ی کامل', emoji: '📝' },
        ],
        items: cards('c', [
          [
            'But for the coastal wetlands, storms would flood the harbour.',
            'noun-phrase',
            'اگر تالاب‌های ساحلی نبودند، طوفان‌ها بندر را غرق می‌کردند.',
          ],
          [
            'We will release the grant on condition that emissions fall.',
            'clause',
            'کمک‌هزینه را به‌شرطی آزاد می‌کنیم که آلاینده‌ها کاهش یابند.',
          ],
          [
            'Were it not for glacier melt, the valley would stay dry.',
            'noun-phrase',
            'اگر ذوب یخچال طبیعی نبود، دره خشک می‌ماند.',
          ],
          [
            'Supposing permafrost thawed faster, how would pipelines cope?',
            'clause',
            'فرض کنیم خاک یخ‌زده سریع‌تر آب شود، خطوط لوله چطور دوام می‌آورند؟',
          ],
          [
            'Had it not been for early alerts, the wildfire would have claimed homes.',
            'noun-phrase',
            'اگر هشدارهای زودهنگام نبود، آتش‌سوزی جنگلی خانه‌ها را می‌سوزاند.',
          ],
          [
            'Assuming that the treaty is ratified, subsidies will shift to solar.',
            'clause',
            'به‌فرض تصویب معاهده، یارانه‌ها به سمت انرژی خورشیدی می‌رود.',
          ],
          [
            'In the event of a severe drought, water rationing starts at once.',
            'noun-phrase',
            'در صورت وقوع خشکسالی شدید، سهمیه‌بندی آب فوراً آغاز می‌شود.',
          ],
          [
            'Even if rainfall returns, deep aquifers will recover slowly.',
            'clause',
            'حتی اگر بارندگی برگردد، سفره‌های آب زیرزمینی به‌آرامی احیا می‌شوند.',
          ],
          [
            'Without stricter enforcement, illegal logging would resume.',
            'noun-phrase',
            'بدون اجرای سخت‌گیرانه‌تر، قطع غیرقانونی درختان از سر گرفته می‌شد.',
          ],
          [
            'Only if nations share grid data can outages be prevented.',
            'clause',
            'فقط در صورتی که کشورها داده‌های شبکه را هم‌رسانی کنند می‌توان از قطعی جلوگیری کرد.',
          ],
        ]),
      },
    ),

    activity(
      U,
      'gap-alternatives',
      'gapfill',
      meta(
        'جایگزین‌های رسمی if',
        'عبارت شرطی مناسب را با توجه به زمان و ساختار جمله انتخاب کن.',
        ['grammar', 'en-c12-conditional-alternatives'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            '___ the coastal wetlands, winter surges would erode half the shoreline.',
            'But for',
            [
              [
                'On condition that',
                'بعد از on condition that جمله‌واره‌ی کامل می‌آید، نه گروه اسمی تنها.',
              ],
              ['Assuming', 'Assuming معنای «اگر … نبود» نمی‌دهد و با جمله‌واره می‌آید.'],
              ['Unless', 'Unless به معنی «مگر اینکه» است و جمله‌واره می‌خواهد.'],
            ],
            'اگر تالاب‌های ساحلی نبودند، موج‌های زمستانی نیمی از ساحل را فرسوده می‌کردند.',
          ),
          g(
            'g2',
            '___ the rapid evacuation, casualties from the wildfire would have been devastating.',
            'Had it not been for',
            [
              [
                'Were it not for',
                'جمله‌ی نتیجه گذشته است (would have been)؛ پس Had it not been for لازم است.',
              ],
              [
                'If it were not for',
                'برای شرط خیالی در گذشته از Had it not been for استفاده می‌کنیم.',
              ],
              ['Should it not be for', 'چنین ساختاری در انگلیسی درست نیست.'],
            ],
            'اگر تخلیه‌ی سریع نبود، تلفات آتش‌سوزی جنگلی ویرانگر می‌شد.',
          ),
          g(
            'g3',
            'The bank will finance the wind grid ___ the operator publishes annual audits.',
            'on condition that',
            [
              ['in the event of', 'بعد از in the event of اسم می‌آید، نه جمله‌واره‌ی کامل.'],
              ['but for', 'بعد از but for گروه اسمی می‌آید و معنایش «اگر … نبود» است.'],
              ['without', 'بعد از without اسم یا -ing می‌آید، نه فاعل + فعل.'],
            ],
            'بانک شبکه‌ی بادی را به‌شرطی تأمین مالی می‌کند که بهره‌بردار ممیزی سالانه منتشر کند.',
          ),
          g(
            'g4',
            '___ a sudden reservoir drop, emergency pumps will draw from deep aquifers.',
            'In the event of',
            [
              [
                'In the event that',
                'بعد از that جمله‌واره‌ی کامل لازم است؛ اینجا گروه اسمی داریم.',
              ],
              ['Supposing', 'بعد از Supposing جمله‌واره‌ی کامل می‌آید.'],
              ['Provided that', 'Provided that به دنبال جمله‌واره می‌آید، نه گروه اسمی تنها.'],
            ],
            'در صورت افت ناگهانی مخزن، پمپ‌های اضطراری از سفره‌های آب زیرزمینی برداشت خواهند کرد.',
          ),
          g(
            'g5',
            '___ that subsidies ended tomorrow, could rural farms still transition cleanly?',
            'Supposing',
            [
              ['But for', 'بعد از But for گروه اسمی می‌آید، نه بند that.'],
              ['Without', 'Without پیش از that نمی‌آید.'],
              ['In the event of', 'با of گروه اسمی لازم است، نه بند that.'],
            ],
            'فرض کنیم یارانه‌ها فردا قطع شوند؛ آیا مزارع روستایی همچنان می‌توانند گذار پاک داشته باشند؟',
          ),
          g(
            'g6',
            '___ public subsidies, small towns could not afford modern flood barriers today.',
            'Were it not for',
            [
              [
                'Had it not been for',
                'نتیجه مربوط به اکنون است (could not afford … today)؛ Were it not for دقیق است.',
              ],
              ['Were not it for', 'ترتیب ثابت Were it not for است.'],
              ['If were it not for', 'وقتی وارونه می‌کنیم، دیگر if نمی‌آوریم.'],
            ],
            'اگر یارانه‌های عمومی نبود، شهرهای کوچک امروز از پس هزینه‌ی سدهای سیلاب مدرن برنمی‌آمدند.',
          ),
          g(
            'g7',
            '___ the envoy arrives by noon, the afternoon session can ratify the accord.',
            'Assuming',
            [
              ['Without', 'بعد از Without اسم می‌آید و معنایش هم منفی است.'],
              ['But for', 'But for گروه اسمی می‌گیرد و معنای منفی دارد.'],
              ['In the event of', 'با of جمله‌ی کامل نمی‌آید.'],
            ],
            'با فرض اینکه فرستاده تا ظهر برسد، نشست بعدازظهر می‌تواند توافق‌نامه را تصویب کند.',
          ),
        ],
      },
    ),

    activity(
      U,
      'gap-nuance',
      'gapfill',
      meta(
        'ظرافت‌های شرطی: will/would، should، even if',
        'ساختار دقیق را بر اساس لحن، احتمال و شرط انحصاری انتخاب کن.',
        ['grammar', 'en-c12-conditional-nuance'],
        2,
        4,
      ),
      {
        items: [
          g(
            'g1',
            'If you ___ kindly review the draft accord, we can present it to the delegates.',
            'would',
            [
              ['reviewing', 'بعد از فاعل you فعل صرف‌شده لازم است.'],
              [
                'had reviewed',
                'جمله‌ی نتیجه حال/آینده است (can present)؛ برای درخواست مؤدبانه If you would درست است.',
              ],
              ['should have', 'برای درخواست محترمانه از If you would kindly… استفاده می‌کنیم.'],
            ],
            'اگر لطفاً پیش‌نویس توافق‌نامه را بررسی بفرمایید، می‌توانیم آن را به نمایندگان ارائه دهیم.',
          ),
          g(
            'g2',
            'If major emitters ___ cooperate voluntarily, regulators will impose carbon levies.',
            'won’t',
            [
              [
                'wouldn’t have',
                'نتیجه آینده است (will impose)؛ برای نشان دادن امتناع در حال/آینده won’t می‌آید.',
              ],
              ['didn’t will', 'will هرگز بعد از didn’t نمی‌آید.'],
              ['shall not', 'برای امتناع و نخواستن، won’t دقیق و طبیعی است.'],
            ],
            'اگر آلاینده‌سازهای بزرگ داوطلبانه همکاری نکنند، نهادهای ناظر عوارض کربن وضع خواهند کرد.',
          ),
          g(
            'g3',
            'If reservoir levels ___ fall below the critical threshold, rationing will take effect.',
            'should',
            [
              [
                'would',
                'برای احتمال اندک در شرطی نوع اول از if + should + فعل ساده استفاده می‌کنیم.',
              ],
              ['will', 'اینجا درخواست یا میل نیست، بلکه احتمال کم است: if … should.'],
              ['might to', 'بعد از might حرف to نمی‌آید.'],
            ],
            'اگر احیاناً سطح مخزن زیر آستانه‌ی بحرانی بیفتد، سهمیه‌بندی اجرایی خواهد شد.',
          ),
          g(
            'g4',
            'The summit will proceed in November ___ every delegation signs beforehand.',
            'whether or not',
            [
              ['only if', 'معنا بی‌تأثیر بودن شرط است («چه امضا کنند چه نکنند»)، نه شرط انحصاری.'],
              ['if or not', 'ساختار درست whether or not است؛ if or not غلط است.'],
              ['but for', 'بعد از but for گروه اسمی می‌آید.'],
            ],
            'اجلاس در نوامبر برگزار خواهد شد چه همه‌ی هیئت‌ها از پیش امضا کنند چه نکنند.',
          ),
          g(
            'g5',
            '___ we halt deforestation this year, degraded soils will need decades to recover.',
            'Even if',
            [
              ['Only if', 'Only if در آغاز جمله وارونگی می‌خواهد و معنا را برعکس می‌کند.'],
              ['Unless', 'Unless یعنی «مگر اینکه» که با معنای جمله نمی‌خواند.'],
              ['But for', 'بعد از But for اسم می‌آید، نه جمله‌واره.'],
            ],
            'حتی اگر امسال جنگل‌زدایی را متوقف کنیم، خاک‌های تخریب‌شده برای احیا دهه‌ها زمان می‌خواهند.',
          ),
          g(
            'g6',
            'Only if coastal cities upgrade their drainage ___ the next monsoon.',
            'will they withstand',
            [
              [
                'they will withstand',
                'بعد از Only if در ابتدای جمله، بخش اصلی باید وارونه شود: will they withstand.',
              ],
              ['withstand they will', 'فعل کمکی will باید جلوی فاعل بیاید.'],
              ['they withstand', 'هم وارونگی و هم will برای نتیجه لازم است.'],
            ],
            'فقط در صورتی که شهرهای ساحلی زهکشی خود را ارتقا دهند، در برابر موسمی بعدی تاب خواهند آورد.',
          ),
          g(
            'g7',
            'If you ___ just wait in the briefing room, the climate envoy will join you shortly.',
            'will',
            [
              ['waiting', 'فعل صرف‌شده لازم است.'],
              [
                'would have',
                'برای درخواست مؤدبانه‌ی اکنون، If you will just wait ساختار استاندارد است.',
              ],
              ['must to', 'بعد از must حرف to نمی‌آید.'],
            ],
            'اگر لطفاً در اتاق نشست منتظر بمانید، فرستاده‌ی اقلیمی به‌زودی به شما ملحق می‌شود.',
          ),
        ],
      },
    ),

    activity(
      U,
      'sentence',
      'sentence',
      meta(
        'جمله‌سازی با شرط‌های پیشرفته',
        'واژه‌ها را مرتب کن تا جمله‌ی شرطی دقیق بسازی.',
        ['grammar', 'en-c12-conditional-alternatives'],
        2,
        4,
      ),
      {
        items: [
          sent(
            's1',
            'اگر تالاب‌ها نبودند، سیلاب بسیار بدتر می‌شد.',
            ['Were', 'it', 'not', 'for', 'the', 'wetlands,', 'flooding', 'would', 'be', 'worse.'],
            { extra: ['if'] },
          ),
          sent('s2', 'اگر معاهده نبود، آلاینده‌ها دو برابر می‌شدند.', [
            'But',
            'for',
            'the',
            'treaty,',
            'emissions',
            'would',
            'have',
            'doubled.',
          ]),
          sent(
            's3',
            'در صورت وقوع خشکسالی، سهمیه‌بندی فوراً آغاز می‌شود.',
            ['In', 'the', 'event', 'of', 'a', 'drought,', 'rationing', 'starts', 'immediately.'],
            { extra: ['that'] },
          ),
          sent('s4', 'فقط در صورتی که کشورها همکاری کنند، آلاینده‌ها کاهش می‌یابد.', [
            'Only',
            'if',
            'nations',
            'cooperate',
            'will',
            'emissions',
            'fall.',
          ]),
          sent('s5', 'اگر لطفاً این پیش‌نویس را امضا بفرمایید، می‌توانیم ادامه دهیم.', [
            'If',
            'you',
            'would',
            'kindly',
            'sign',
            'the',
            'draft,',
            'we',
            'can',
            'proceed.',
          ]),
          sent(
            's6',
            'حتی اگر یارانه‌ها تمام شود، انرژی خورشیدی ارزان‌تر می‌ماند.',
            ['Even', 'if', 'subsidies', 'end,', 'solar', 'remains', 'cheaper.'],
            { extra: ['unless'] },
          ),
        ],
      },
    ),

    activity(
      U,
      'blitz',
      'blitz',
      meta(
        'بلیتز شرطی فراتر از if',
        'درست یا غلط؟',
        ['grammar', 'en-c12-conditional-nuance'],
        2,
        2,
      ),
      {
        seconds: 50,
        statements: [
          tf('b1', 'جمله‌ی «But for the treaty, emissions would be higher.» درست است.', true),
          tf(
            'b2',
            'جمله‌ی «But for it rained, the trail would be open.» درست است.',
            false,
            'بعد از But for گروه اسمی می‌آید، نه جمله‌ی کامل: But for the rain…',
          ),
          tf(
            'b3',
            'در «If you would kindly sign here…» کاربرد would برای درخواست مؤدبانه درست است.',
            true,
          ),
          tf(
            'b4',
            'جمله‌ی «Only if we act now we will halt erosion.» درست است.',
            false,
            'بعد از Only if در اول جمله، بخش اصلی وارونه می‌شود: will we halt erosion.',
          ),
          tf(
            'b5',
            'جمله‌ی «Had it not been for early alerts, homes would have burned.» درست است.',
            true,
          ),
          tf(
            'b6',
            'جمله‌ی «The vote goes ahead if or not they attend.» درست است.',
            false,
            'با or not از whether استفاده می‌کنیم: whether or not they attend.',
          ),
          tf(
            'b7',
            'جمله‌ی «If temperatures should exceed that limit, crops will fail.» احتمال کم را نشان می‌دهد و درست است.',
            true,
          ),
          tf(
            'b8',
            'عبارت «In the event of» همیشه به دنبال یک جمله‌ی کامل با فاعل و فعل می‌آید.',
            false,
            'In the event of با گروه اسمی می‌آید (in the event of a drought)؛ برای جمله‌واره in the event that می‌آید.',
          ),
        ],
      },
    ),

    activity(
      U,
      'dialogue',
      'dialogue',
      meta(
        'مذاکره در نشست اقلیمی',
        'با نماینده‌ی بین‌المللی درباره‌ی شروط توافق‌نامه و طرح اضطراری گفت‌وگو کن.',
        ['communication', 'climate-global'],
        2,
        4,
      ),
      {
        scenes: [
          {
            id: 'climate-summit',
            title: 'کمیته‌ی پیش‌نویس معاهده‌ی اقلیمی',
            emoji: '🌍',
            setting:
              'در حاشیه‌ی اجلاس اقلیمی با یکی از مذاکره‌کنندگان روی بندهای نهایی کار می‌کنی.',
            turns: [
              say(
                'Soren',
                'Will the regional fund support our grid upgrade this autumn?',
                'آیا صندوق منطقه‌ای پاییز امسال از ارتقای شبکه‌ی برق ما حمایت می‌کند؟',
              ),
              you(
                'Yes, on condition that we publish verified emissions data.',
                [
                  'Yes, in the event of we publish verified emissions data.',
                  'بعد از in the event of اسم می‌آید و معنایش شرط همکاری نیست.',
                ],
                [
                  'Yes, but for we publish verified emissions data.',
                  'but for با گروه اسمی می‌آید و معنی «اگر … نبود» دارد.',
                ],
              ),
              say(
                'Soren',
                'What if two delegations still refuse to sign before the deadline?',
                'اگر دو هیئت همچنان پیش از مهلت از امضا خودداری کنند چه؟',
              ),
              you(
                'The pilot project will launch whether or not they join.',
                [
                  'The pilot project will launch if or not they join.',
                  'ساختار درست whether or not است، نه if or not.',
                ],
                [
                  'The pilot project will launch only if or not they join.',
                  'only if با or not ترکیب نمی‌شود.',
                ],
              ),
              say(
                'Soren',
                'And how important were the restored wetlands during last winter’s storm?',
                'تالاب‌های احیاشده در طوفان زمستان گذشته چقدر مؤثر بودند؟',
              ),
              you(
                'Vital—had it not been for those wetlands, the port would have flooded.',
                [
                  'Vital—were it not for those wetlands, the port would have flooded.',
                  'چون ماجرا در زمستان گذشته بود (would have flooded)، Had it not been for دقیق‌تر است.',
                ],
                [
                  'Vital—had not it been for those wetlands, the port would have flooded.',
                  'ترتیب درست Had it not been for است.',
                ],
              ),
            ],
          },
        ],
      },
    ),

    activity(
      U,
      'challenge',
      'quiz',
      meta(
        'چالش: شرطی فراتر از if',
        'همه‌ی واژگان اقلیمی و ساختارهای شرطی این درس را بیازما.',
        ['vocabulary', 'climate-global'],
        3,
        4,
      ),
      {
        questions: [
          qs('c1', 'mitigate', 'کاهش دادن شدت آسیب', [
            'تصویب رسمی کردن',
            'تخلیه کردن',
            'متوقف کردن',
          ]),
          qs('c2', 'aquifer', 'سفره‌ی آب زیرزمینی', ['یخچال طبیعی', 'خاک همیشه یخ‌زده', 'مخزن سد']),
          q(
            'c3',
            '___ the new seawall, low-lying districts would flood every spring.',
            'Were it not for',
            ['On condition that', 'Supposing', 'Whether or not'],
          ),
          q(
            'c4',
            '___ a power outage, backup batteries keep water pumps running.',
            'In the event of',
            ['In the event that', 'Assuming', 'Even if'],
          ),
          q('c5', 'Only if regulators enforce the cap ___ emissions drop.', 'will', [
            'they will',
            'that',
            'would have',
          ]),
          qs('c6', 'ratify', 'تصویب رسمی کردن', ['سهمیه‌بندی کردن', 'فرسایش یافتن', 'ناظر بودن']),
          q('c7', 'If you ___ kindly circulate the annex, we can vote at three.', 'would', [
            'had',
            'were to be',
            'must to',
          ]),
          q(
            'c8',
            '___ the drought ends soon, depleted reservoirs will take years to refill.',
            'Even if',
            ['But for', 'Without', 'Only if'],
          ),
        ],
      },
    ),
  ],
};
