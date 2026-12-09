/* درس «أغلى من الذهب» — بيانات الدرس فقط؛ المحرك والتصميم في egy-prep3-t1-book.html */
(function(){
const GW={
 'السياج':['الحائط أو السور الذي يحمي ما وراءه','الجمع: السُّوج والأسوِجة'],
 'تتجلى':['تظهر وتتضح','المضاد: تختفي'],
 'المغريات':['الأشياء الجاذبة أو الخادعة التي تثير الطمع','المفرد: المُغرية'],
 'ساحقة':['حاسمة'],
 'النزال':['المواجهة'],
 'كفيلة':['ضامنة'],
 'التتويج':['التكريم'],
 'الدنايا':['النقائص والمعايب','المفرد: الدَّنِيَّة'],
 'التعصب':['التشدد','المضاد: التسامح'],
 'أحلك':['أشد وأصعب'],
 'كنف':['حفظ ورعاية','الجمع: أكناف']
};
const GWK=Object.keys(GW);
const TXT=[
 'تُعدُّ الأخلاقُ <w>السياج</w> الواقي الذي يحمي شبابنا من الانزلاق نحو الممارسات غير السوية، وفي ميدان الرياضة <w>تتجلى</w> هذه الأخلاق في أسمى صورها حين تقترن القوة بالرحمة والنزاهة؛ وهذا ما جسّده البطل المصري محمد رشوان في أولمبياد لوس أنجلوس عام 1984م؛ فلم تكن المباراة النهائية في رياضة (الجودو) مجرد صراع على ميدالية ذهبية، بل كانت اختبارًا حقيقيًا لمعدن الإنسان والقيم التي تربّى عليها في <w>كنف</w> أسرته ومجتمعه؛ ليعكس صورة مشرفة للشاب الذي يتمسك بآدابه مهما بلغت <w>المغريات</w>.',
 'دخل رشوان منافسات الأولمبياد بثقة وثبات، ونجح في تحقيق انتصارات <w>ساحقة</w> قادته إلى المباراة النهائية؛ ليصطدم بأحد أعظم لاعبي (الجودو) في التاريخ الياباني (ياماشيتا) بطل العالم. وقبل انطلاق <w>النزال</w> الحاسم، علم رشوان أن منافسه يعاني من إصابة بالغة في ساقه اليمنى؛ وهي نقطة ضعف لو استغلها بطلنا لكانت <w>كفيلة</w> بمنحه الميدالية الذهبية. لكن ما حدث بعد ذلك أذهل العالم؛ فقد اتخذ رشوان قرارًا تاريخيًا بتجنب الهجوم على القدم المصابة تمامًا، مفضلًا أن يخسر المباراة بشرف ومروءة، على أن يفوز بطريقة تتنافى مع آداب اللعب النظيف.',
 'لم يكن هذا الموقف النبيل لفتة عابرة، بل كان درسًا عمليًا يثبت أن الأخلاق ترفع من شأن صاحبها فوق منصات <w>التتويج</w>؛ فعلى الرغم من حصول رشوان على الميدالية الفضية، احتفى به العالم أجمع بطلًا للقيم؛ إذ منحته لجنة اللعب النظيف التابعة لليونسكو جائزة الروح الرياضية عام 1985م، ولم تنسَ اليابان صنيعه، فظل رمزًا ملهمًا يُدرَّس في مناهجها، حتى توّجت مسيرته لاحقًا بمنحه وسام (الشمس المشرقة)، وهو من أرفع الأوسمة اليابانية؛ وهو ما يثبت أن السلوك القويم يكسر حواجز اللغة والجغرافيا، ويترك أثرًا لا تمحوه الأيام.',
 'إن غرس هذه القيم في نفوس شبابنا يُعدُّ صمام أمان يبني شخصياتهم على النزاهة والترفّع عن <w>الدنايا</w> والانتهازية؛ فقصة رشوان تعلّم الشباب أن النجاح القائم على استغلال آلام الآخرين هو نجاح زائف يفتقر إلى الشرف، وبتمسّك جيلنا بهذه الآداب، يتحوّل المجتمع إلى بيئة من التنافس الشريف، وتختفي مظاهر <w>التعصب</w> الأعمى؛ ليدرك الجميع أن الغاية من الرياضة هي الارتقاء بروح الإنسان قبل بناء جسده.',
 'ختامًا ستظل سيرة محمد رشوان حية في وجداننا؛ لتذكّرنا بأن الآداب التي تحمي شبابنا ليست شعارات تُردَّد، بل مواقف تُمارَس في <w>أحلك</w> الظروف وأصعب التحديات، فالبطل الحقيقي هو من يضبط انفعالاته ويحكّم ضميره في لحظتي النصر والهزيمة، وما أحوج شبابنا اليوم إلى الاقتداء بهذه النماذج المشرّفة! ليواجهوا الحياة بقلوب رحيمة وأخلاق سامية، متيقّنين أن الذهب قد ينطفئ بريقه، لكن بريق الأخلاق يزداد لمعانًا بمرور الزمن.'
];

 const EV=[
  ['m','مرادف «أحلك»:',['أشد','أحقر','أضيق','أغلب'],'أحلك الظروف: أشدّها وأصعبها.','يحدد مرادف الكلمة'],
  ['m','مضاد «التعصب»:',['التسامح','التعاون','التودد','التنافس'],'التعصب: التشدد، ومضادّه التسامح.','يحدد ضد الكلمة'],
  ['e','ب) لماذا يعدّ غرس القيم في نفوس شبابنا صمام أمان للمجتمع؟','لأنه يبني شخصياتهم على النزاهة والترفع عن الدنايا والانتهازية، ويحوّل المجتمع إلى بيئة من التنافس الشريف.',1,'يفهم النص ويعلّل'],
  ['e','ج) كيف فسّر النص مفهوم «النجاح الزائف»؟','هو النجاح القائم على استغلال آلام الآخرين، ويفتقر إلى الشرف.','يفسّر المفاهيم'],
  ['e','د) أبيّن أثر التمسك بالقيم الأخلاقية في المجتمع كما ورد في النص.','يتحول المجتمع إلى بيئة من التنافس الشريف، وتختفي مظاهر التعصب الأعمى.','يستوعب الأفكار'],
  ['e','هـ) ما الغاية الحقيقية من الرياضة كما يراها الكاتب؟','الارتقاء بروح الإنسان قبل بناء جسده.','يحدد غاية الكاتب'],
  ['e','و) أستخرج من النص تعبيرًا يدلّ على استمرار أثر القدوة الحسنة.','«ستظل سيرة محمد رشوان حية في وجداننا» أو «بريق الأخلاق يزداد لمعانًا بمرور الزمن».',1,'يستخرج من النص'],
  ['e','ز) أستنتج الفكرة الرئيسة للنص.','الأخلاق هي السياج الواقي للشباب، وغرس القيم يبني مجتمعًا قويًّا ويرتقي بروح الإنسان.',1,'يستنتج الفكرة الرئيسة'],
  ['e','ح) هل الالتزام بالقيم الأخلاقية في المنافسة أهم من تحقيق الفوز المادي؟ أبدي رأيي، معلّلًا.','نعم؛ لأن الفوز الذي يفتقر إلى الشرف نجاح زائف، أما القيم فتبقى حية في وجدان الناس، كما حدث مع محمد رشوان.',1,'يبدي رأيه ويعلّله'],
  ['m','اسم الفاعل من الفعل (استخرج):',['مُستخرِج','مُستخرَج','استخراج','خارج'],'الفعل غير ثلاثي؛ فنقلب حرف المضارعة ميمًا مضمومة ونكسر ما قبل الآخر: مُستخرِج.','يصوغ اسم الفاعل'],
  ['e','أعرب ما تحته خط: «كُنْ حافظًا للعهد».','حافظًا: خبر كُنْ منصوب وعلامة نصبه الفتحة الظاهرة، وهو اسم فاعل فعله (حَفِظَ) ثلاثي على وزن فاعل.','يعرب اسم الفاعل'],
  ['m','الدلالة الإيحائية لكلمة «السياج» في قول الكاتب: «الأخلاق السياج الواقي الذي يحمي شبابنا»:',['الحماية والحفظ','الحائط المحيط بالبيت','الجمال والزينة','القوة والعنف'],'المعنى المباشر للسياج: الحائط المحيط بالشيء، وإيحاؤه: الحماية والحفظ من الانحراف.','يحدد الدلالة الإيحائية'],
  ['e','أبيّن الدلالة الإيحائية لعبارة «صمام أمان» وأثرها في دعم فكرة الكاتب.','توحي بالوقاية من الخطر وحفظ المجتمع من الانهيار؛ وتدعم فكرته بأن غرس القيم ضرورة لحماية المجتمع.',1,'يوضح أثر الكلمة في المعنى'],
  ['m','الكلمة التي كُتبت ألفها اللينة كتابةً صحيحة:',['الفتى','الفتا','العصى','المنتدا'],'«الفتى» ثلاثي أصل ألفه ياء فتُكتب بالياء؛ و«العصا» أصلها واو فتُكتب بالألف؛ و«المنتدى» غير ثلاثي فتُكتب بالياء.','يكتب الألف اللينة'],
  ['m','الكلمة المكتوبة كتابةً صحيحة:',['الدنيا','العليى','مستشفا','ارتقا'],'«الدنيا» سُبقت ألفها بياء فتُكتب بالألف كراهية توالي ياءين؛ أما «مستشفى» و«ارتقى» فغير ثلاثيين فتُكتبان بالياء، و«العليا» بالألف.','يكتب الألف اللينة']
 ];
 const SK=['القراءة','القراءة','القراءة','القراءة','القراءة','القراءة','القراءة','القراءة','القراءة','النحو','النحو','البلاغة','البلاغة','الإملاء','الإملاء'];
 const PASS=`<p style="font-size:1.35rem;line-height:2.1">«إن غرس هذه القيم في نفوس شبابنا يعدّ صمام أمان يبني شخصياتهم على النزاهة والترفّع عن الدنايا والانتهازية؛ فقصة رشوان تعلّم الشباب أن النجاح القائم على استغلال آلام الآخرين هو نجاح زائف يفتقر إلى الشرف، وبتمسّك جيلنا بهذه الآداب، يتحول المجتمع إلى بيئة من التنافس الشريف، وتختفي مظاهر التعصب الأعمى؛ ليدرك الجميع أن الغاية من الرياضة هي الارتقاء بروح الإنسان قبل بناء جسده. ختامًا ستظل سيرة محمد رشوان حية في وجداننا؛ لتذكّرنا بأن الآداب التي تحمي شبابنا ليست شعارات تُردَّد، بل مواقف تُمارَس في أحلك الظروف وأصعب التحديات، فالبطل الحقيقي هو من يضبط انفعالاته ويحكّم ضميره في لحظتي النصر والهزيمة، وما أحوج شبابنا اليوم إلى الاقتداء بهذه النماذج المشرّفة! ليواجهوا الحياة بقلوب رحيمة وأخلاق سامية، متيقّنين أن الذهب قد ينطفئ بريقه، لكن بريق الأخلاق يزداد لمعانًا بمرور الزمن.»</p>`;

 const W=[['حافظ',1],['كتاب',0],['مستفيد',1],['مكتبة',0],['صادق',1],['ميزان',0],['متكبّر',1],['مِطرقة',0],['باذل',1],['مَلعب',0]];
 const C=['أحدّد فكرة مبتكرة لتناولها في حديثي.','أربط بين فكر النص وما ورد في المقال.','أستشهد بفكر النص والمقال والخبر لدعم حديثي.','أستخدم اللغة الفصحى دون تكلّف في الحديث.','أنوّع في طبقات صوتي بما يدعم هدفي من الحديث.'];
(window.LES=window.LES||{}).gold={title:'🏅 أغلى من الذهب',GW:GW,GWK:GWK,TXT:TXT,sortW:W,sortMsg:function(ok){return 'النتيجة: '+ok+' من 5 — أسماء الفاعل: حافظ، مستفيد، صادق، متكبّر، باذل. أما (كتاب – مكتبة – ميزان – مِطرقة – مَلعب) فأسماء جامدة أو أسماء مكان/آلة وليست أسماء فاعل.'},selfC:C,
 ev:{EV:EV,SK:SK,PASS:PASS,pimg:'medal.jpg',name:'أغلى من الذهب'},
 build:function(P){
 /* الأهداف */
 P.goals=`<h3>🎯 أهداف الدرس</h3>
 <div class="tsub"><button class="on" onclick="tsw(0,this)">🎯 الأهداف</button><button onclick="tsw(1,this)">💭 أتأمل وأتوقع</button><button onclick="tsw(2,this)">🗣️ أصف وأعبّر</button><button onclick="tsw(3,this)">✏️ أكتب وأبدع</button></div>
 <div class="tsp on">
 <div class="gbg"><h4>من المتوقع بعد نهاية الدرس أن يكون الطالب قادرًا على أن:</h4>
 <ul style="margin:0;padding-inline-start:26px;line-height:2.1">
 <li>يستنتج مظاهر تقدير محمد رشوان عالميًّا.</li>
 <li>يستخلص القيم الأخلاقية التي يبرزها النص.</li>
 <li>يطبّق القيم المستفادة من الدرس في مواقف حياتية معاصرة.</li>
 <li>يستنتج الفكر الرئيسة والفكر الفرعية، والفكر الداعمة لفهم المقروء.</li>
 <li>يُحدّد النتائج المترتبة على تبنّي الفكر التي يطرحها الكاتب.</li>
 <li>يستنتج أثر المعنى البعيد للكلمة في دعم وجهة نظر الكاتب.</li>
 <li>يتعرّف كيفية صَوغ اسم الفاعل من الفعل الثلاثي وغير الثلاثي.</li>
 <li>يكتب الألف اللينة في الأسماء والأفعال والحروف بطريقة صحيحة.</li></ul><div class="gcap">محمد رشوان في أولمبياد لوس أنجلوس 1984م</div></div>
 </div><div class="tsp"><h3 style="font-size:1.35rem">💭 أتأمّل وأتوقّع</h3>
 ${reveal('بِمَ توحي إليك عبارة: «الأخلاق أغلى من الذهب»؟','توحي بأن القيم والمبادئ أثمن من المكاسب المادية والميداليات، وأن الإنسان يُقاس بأخلاقه قبل إنجازاته.',1)}
 ${reveal('ماذا يمكن أن يحدث إذا غابت الأخلاق عن الرياضة؟','يسود التعصب والعنف والغش، وتفقد الرياضة هدفها في بناء الإنسان وتتحول إلى صراع على الفوز بأي ثمن.',1)}
 </div><div class="tsp"><h3 style="font-size:1.35rem">🗣️ أصف وأعبّر (من الاستماع)</h3>
 <div class="box">«إن عاطفة الوالدين تجاه الأبناء من أسمى المشاعر الإنسانية وأصدقها». بعد استماعك إلى النص، صف الصور مستعينًا بكلمات وردت به.</div>
 <img class="img" src="${IMG}photos3.jpg" alt="ثلاث صور عن عاطفة الوالدين">
 <div class="box"><h4>أتحدّث وأوضّح وأدلّل</h4>الفكرة: الوالدان قد يختلفان في طريقة تعبيرهما عن عواطفهما.<br>• أتحدث عن الفكرة بأسلوبي. • أوضّح موقفي منها بالتأييد أو المعارضة. • أُظهر الأدلة والحجج التي تدعم موقفي.</div>
 </div><div class="tsp"><h3 style="font-size:1.35rem">✏️ أكتب وأبدع</h3>
 <div class="sand">اكتب نصًّا قصصيًّا تدور أحداثه حول تعدّد وجهات النظر بين أبٍ يخشى على ابنه من مخاطر التكنولوجيا، وابنٍ يرى أنها وسيلة مهمة للتعلّم والتواصل، على أن تبيّن كيف انتهى الحوار بينهما بتفهّم كلٍّ منهما لعالم الآخر، مبرزًا القيم الأخلاقية التي حكمت حوارهما.</div>
 <textarea placeholder="اكتب نصّك هنا..."></textarea></div>`;
 /* النص */
 P.text=`<h3>📖 نصّ القراءة: أغلى من الذهب</h3>
 <div class="tsp on"><div class="fs"><button onclick="fz(1)">أ+</button><button onclick="fz(-1)">أ−</button><span class="pill">اضغط على الكلمة الحمراء لمعرفة معناها</span></div>
 <div class="box text" id="txt"><img class="inimg" src="${IMG}judo-q.jpg" alt="رشوان في نزال الجودو">${TXT.map(p=>`<p>${wrapW(p)}</p>`).join('')}</div></div>`;
 /* المفردات */
 P.vocab=`<h3>🔍 كلماتي الجديدة</h3>
 <div class="tsub"><button class="on" onclick="tsw(0,this)">🔍 بطاقات الكلمات</button><button onclick="tsw(1,this)">🧩 قاموسي اللغوي</button><button onclick="tsw(2,this)">📋 أضع في جملة</button></div>
 <div class="tsp on"><p>اضغط على البطاقة لتقلبها وتعرف المعنى.</p>
 <div class="fc">${GWK.map(k=>`<button data-k="${k}"><span class="w">${k}</span><span class="m">اضغط لمعرفة المعنى</span></button>`).join('')}</div>
 </div><div class="tsp"><h3 style="font-size:1.35rem">🧩 أطوّر قاموسي اللغوي</h3><p>أختار معنى الكلمة الملوّنة في الجملة مستعينًا بالسياق:</p>
 <div class="pg" data-lbl="١,٢,٣">
 ${mcq('«احتُفِيَ به العالم أجمع بطلًا للقيم»: معنى «احتفى»',['أشاد','اقتدى','سمع','تفاعل'],'احتفى به: أشاد به وأكرمه.')}
 ${mcq('«يبني شخصياتهم على النزاهة والترفّع عن الدنايا والانتهازية»: معنى «الانتهازية»',['الاستغلال','الغرور','النفاق','العنف'],'الانتهازية: استغلال الفرص لتحقيق مصلحة شخصية دون مراعاة القيم.')}
 ${mcq('«تختفي مظاهر التعصب الأعمى»: معنى «التعصب»',['التشدد','التقليد','التنمر','التخلف'],'التعصب: التشدد في الرأي، ومضادّه: التسامح.')}
 </div>
 </div><div class="tsp"><h3 style="font-size:1.35rem">📋 أضع المطلوب في جملة من إنشائي</h3>
 <div class="pg" data-lbl="١,٢,٣,٤">
 ${reveal('الكلمة: «كفيلة» — المطلوب: أذكر معناها.','ضامنة.')}
 ${reveal('الكلمة: «تتنافى» — المطلوب: أذكر مضادّها.','تتوافق.')}
 ${reveal('الكلمة: «العالم» — المطلوب: أذكر جمعها.','العوالم.')}
 ${reveal('الكلمة: «آداب» — المطلوب: أذكر مفردها.','أدب.')}
 </div>
 <p class="sug">اكتب أنت جملة مفيدة بكل كلمة في دفترك.</p></div>`;
 /* الفهم */
 P.under=`<h3>🧠 أفهم المقروء وأحلّله</h3>
 <div class="tsub"><button class="on" onclick="tsw(0,this)">🗺️ خريطة الأفكار</button><button onclick="tsw(1,this)">❓ أقرأ ثم أجيب</button><button onclick="tsw(2,this)">📄 الفقرة الثانية</button></div>
 <div class="tsp on">
 <div class="map">
  <div class="core">الفكرة الرئيسة<small>الأخلاق هي السياج الواقي للشباب</small></div>
  <div class="node"><b>الفكرة الفرعية (1)</b>محمد رشوان مرآة لآداب مجتمعه.<div class="d"><b>الفكر الداعمة:</b>١. توضيح المباراة لمعدن الإنسان.<br>٢. رشوان صورة مشرفة للشاب الذي يتمسك بآدابه.</div></div>
  <div class="node"><b>الفكرة الفرعية (2) <span class="sug">(مقترحة)</span></b>القوة تقترن بالرحمة والنزاهة في الرياضة.<div class="d">١. رفض رشوان استغلال إصابة منافسه.<br>٢. فضّل خسارة المباراة بشرف على الفوز بطريقة تتنافى مع اللعب النظيف.</div></div>
  <div class="node"><b>الفكرة الفرعية (3) <span class="sug">(مقترحة)</span></b>الأخلاق ترفع شأن صاحبها فوق منصات التتويج.<div class="d">١. نال جائزة الروح الرياضية من لجنة اللعب النظيف التابعة لليونسكو عام 1985م.<br>٢. منحته اليابان وسام «الشمس المشرقة».</div></div>
  <div class="node"><b>الفكرة الفرعية (4) <span class="sug">(مقترحة)</span></b>غرس القيم صمام أمان للمجتمع.<div class="d">١. يبني الشخصية على النزاهة والترفع عن الدنايا.<br>٢. يحوّل المجتمع إلى بيئة تنافس شريف وتختفي منها مظاهر التعصب.</div></div>
 </div>
 <p class="sug">اضغط على كل فكرة فرعية لتظهر الفكر الداعمة لها. الفكر الداعمة: الفكر التي تساعد على توضيح الفكرة الفرعية وتقويتها بالأمثلة أو الشرح أو الأدلة.</p>
 </div><div class="tsp"><h3 style="font-size:1.35rem">❓ أقرأ ثم أجيب</h3>
 <div class="pgx">
 <div class="qgroup" data-labels="١,٢,٣,٤,٥">${reveal('١. أعلّل: رفض رشوان استغلال إصابة منافسه.','لأنه يرى أن النجاح القائم على استغلال آلام الآخرين نجاح زائف يفتقر إلى الشرف، وأن القيم التي تربّى عليها أغلى من الميدالية الذهبية.',1)}
 ${reveal('٢. علامَ يدلّ موقف رشوان من ملامح شخصيّته؟','يدل على نزاهته ومروءته وشرفه وقدرته على ضبط انفعالاته وتحكيم ضميره.',1)}
 ${reveal('٣. أبيّن ما يتعلّمه الشباب من قصة رشوان.','أن الأخلاق هي السياج الواقي، وأن البطولة الحقيقية بالقيم لا بالميداليات، وأن النجاح القائم على استغلال الآخرين نجاح زائف.',1)}
 ${reveal('٤. ما الغاية الحقيقية من ممارسة الرياضة؟','الارتقاء بروح الإنسان قبل بناء جسده.')}
 ${reveal('٥. في ضوء فهم النص، مَن البطل الحقيقي؟','هو من يضبط انفعالاته ويحكّم ضميره في لحظتي النصر والهزيمة، كما فعل محمد رشوان.')}</div>
 </div>
 </div><div class="tsp"><h3 style="font-size:1.35rem">📄 أقرأ ثم أجيب (الفقرة الثانية)</h3>
 <div class="box text"><img class="inimg" src="${IMG}judo-q.jpg" alt=""><p>«دخل رشوان منافسات الأولمبياد بثقة وثبات، ونجح في تحقيق انتصارات ساحقة قادته إلى المباراة النهائية؛ ليصطدم بأحد أعظم لاعبي (الجودو) في التاريخ الياباني (ياماشيتا) بطل العالم. وقبل انطلاق النزال الحاسم، علم رشوان أن منافسه يعاني من إصابة بالغة في ساقه اليمنى؛ وهي نقطة ضعف لو استغلها بطلنا لكانت كفيلة بمنحه الميدالية الذهبية. لكن ما حدث بعد ذلك أذهل العالم؛ فقد اتخذ رشوان قرارًا تاريخيًا بتجنب الهجوم على القدم المصابة تمامًا، مفضلًا أن يخسر المباراة بشرف ومروءة، على أن يفوز بطريقة تتنافى مع آداب اللعب النظيف.»</p></div>
 <div class="pgx"><div class="pg" data-lbl="ب,جـ,د">
 ${reveal('ب) ما القرار الذي اتخذه رشوان؟ وما سبب ذهول العالم؟','القرار: تجنب الهجوم على القدم المصابة تمامًا مفضلًا أن يخسر بشرف ومروءة. سبب الذهول: أنه رفض استغلال نقطة ضعف كانت كفيلة بمنحه الميدالية الذهبية.')}
 ${reveal('ج) «دخل رشوان منافسات الأولمبياد بثقة وثبات»: أدلّل من الفقرة على أن ثقة رشوان لم تكن غرورًا.','نجح في تحقيق انتصارات ساحقة قادته إلى المباراة النهائية، ثم رفض استغلال إصابة منافسه مفضلًا الخسارة بشرف.')}
 ${reveal('د) «الأخلاق ترفع من شأن صاحبها فوق منصات التتويج»: أدلّل على أن موقف رشوان رفع من شأنه.','احتفى به العالم بطلًا للقيم، ومنحته لجنة اللعب النظيف التابعة لليونسكو جائزة الروح الرياضية عام 1985م، ومنحته اليابان وسام «الشمس المشرقة».')}</div>
 </div></div>`;
 /* التذوق */
 P.taste=`<h3>💎 أتذوّق المقروء وأنقده: الدلالة الإيحائية</h3>
 <div class="tsub"><button class="on" onclick="tsw(0,this)">📺 الشرح</button><button onclick="tsw(1,this)">🧪 التوضيح</button><button onclick="tsw(2,this)">✏️ التطبيق</button></div>
 <div class="tsp on"><h3 style="font-size:1.35rem">🎬 فيديو: ما الدلالة الإيحائية؟</h3>
 <video controls preload="metadata" playsinline style="width:100%;max-width:820px;display:block;margin:10px auto;border-radius:16px;border:3px solid var(--gold);background:#073439" src="${IMG}taste-wb.mp4"></video>
 <details class="vrec"><summary>🎙️ أدوات المعلم: تسجيل صوتك على الفيديو</summary><p>اضغط «ابدأ التسجيل»: يعمل الفيديو من أوله وتُسجَّل قراءتك ويتوقّف تلقائيًا عند نهاية الفيديو (أو اضغط «إيقاف»).</p><div class="vbt"><button class="gob" onclick="vrecGo(this)">⏺ ابدأ التسجيل</button><button class="stp" onclick="vrecStop(this)" disabled>⏹ إيقاف</button><button class="pv" onclick="vrecPrev(this)" hidden>▶ معاينة الفيديو مع صوتي</button><a class="dl" hidden>⬇ حفظ ملف الصوت</a></div><audio controls hidden></audio><div class="st"></div></details></div>
 <div class="tsp"><h3 style="font-size:1.35rem">🧪 أمثلة توضيحية (من خارج الدرس)</h3>
 <div class="exst" id="exst-taste"><div class="exbar"></div><div class="exs"><div class="sen">«<mark>أضاءت</mark> المعرفةُ عقولَهم»</div><div class="row"><div class="cd d1"><small>المعنى المباشر</small><span class="em">💡</span><b>أنارت المكان بالضوء</b></div><div class="ar">⟵</div><div class="cd d2"><small>الدلالة الإيحائية</small><span class="em">🌅</span><b>الوضوح والهداية وزوال الجهل</b></div></div><div class="ef">المعرفة تُنير العقل كما يُنير الضوء الظلام</div></div><div class="exs"><div class="sen">«الصبرُ <mark>مفتاح</mark>ُ الفرج»</div><div class="row"><div class="cd d1"><small>المعنى المباشر</small><span class="em">🗝️</span><b>أداة تفتح الأبواب المغلقة</b></div><div class="ar">⟵</div><div class="cd d2"><small>الدلالة الإيحائية</small><span class="em">🔓</span><b>وسيلة لحلّ الصعاب وبلوغ الغاية</b></div></div><div class="ef">الصبر يفتح لنا أبواب الأمل</div></div><div class="exs"><div class="sen">«الظلمُ <mark>ظلام</mark>ٌ»</div><div class="row"><div class="cd d1"><small>المعنى المباشر</small><span class="em">🌑</span><b>غياب الضوء</b></div><div class="ar">⟵</div><div class="cd d2"><small>الدلالة الإيحائية</small><span class="em">😨</span><b>الخوف والضياع وانعدام الأمان</b></div></div><div class="ef">الظلم يُشعر صاحبه بالضياع</div></div><div class="exs"><div class="sen">«<mark>غرس</mark>ُ القيم في النفوس»</div><div class="row"><div class="cd d1"><small>المعنى المباشر</small><span class="em">🌱</span><b>وضع البذور في الأرض</b></div><div class="ar">⟵</div><div class="cd d2"><small>الدلالة الإيحائية</small><span class="em">🌳</span><b>الرعاية والصبر وانتظار الثمرة</b></div></div><div class="ef">بناء القيم يحتاج رعاية وصبرًا ثم يثمر</div></div><div class="exc"><button onclick="exNext('exst-taste',1)" title="التالي">›</button><div class="dts"><i onclick="exGo('exst-taste',0)"></i><i onclick="exGo('exst-taste',1)"></i><i onclick="exGo('exst-taste',2)"></i><i onclick="exGo('exst-taste',3)"></i></div><button onclick="exNext('exst-taste',-1)" title="السابق">‹</button><button onclick="exPlay('exst-taste',this)" title="تشغيل/إيقاف">⏸</button></div></div></div>
 <div class="tsp"><h3 style="font-size:1.35rem">✏️ أنشطة: أحدّد الأثر البعيد للكلمات في دعم وجهة نظر الكاتب</h3>
 <p>اختر رقم السؤال ثم اضغط «الإجابة». (١–٤ من الكتاب، ٥–٦ إضافيان؛ والإجابات مقترحة.)</p>
 <div class="pg" data-lbl="١,٢,٣,٤,٥,٦">
 ${reveal('«تُعدُّ الأخلاق السياج الواقي الذي يحمي شبابنا» — الكلمة: «السياج»','<b>المعنى المباشر:</b> الحائط المحيط بالشيء.<br><b>الدلالة الإيحائية:</b> الحماية والحفظ والمنع من الانزلاق؛ فالأخلاق درعٌ للشباب.<br><b>الأثر في دعم فكرة الكاتب:</b> يدعم فكرته بأن الأخلاق ضرورية لتوجيه السلوك وحماية الشباب.',)}
 ${reveal('«السلوك القويم يكسر حواجز اللغة والجغرافيا» — الكلمة: «الجغرافيا»','<b>المعنى المباشر:</b> علم المكان والبلدان.<br><b>الدلالة الإيحائية:</b> أن الأخلاق لا تحدّها بلاد ولا لغات، فأثرها يصل إلى كل الناس.<br><b>الأثر في دعم فكرة الكاتب:</b> يدعم فكرته بأن القيم الرفيعة تكسب صاحبها تقديرًا عالميًا.',)}
 ${reveal('«ليصطدم بأحد أعظم لاعبي (الجودو) في التاريخ الياباني» — الكلمة: «يصطدم»','<b>المعنى المباشر:</b> يلتقي بقوة.<br><b>الدلالة الإيحائية:</b> قوة المواجهة وصعوبتها، فالمباراة اختبار لمعدن الإنسان.<br><b>الأثر في دعم فكرة الكاتب:</b> يدعم فكرته بأن موقف رشوان كان في أصعب الظروف، فكان انتصاره الأخلاقي أعظم.',)}
 ${reveal('«مفضلًا أن يخسر المباراة بشرف ومروءة» — الكلمة: «بشرف»','<b>المعنى المباشر:</b> باحترام ومروءة.<br><b>الدلالة الإيحائية:</b> أن الخسارة مع الشرف أعلى قيمة من فوز بلا قيم.<br><b>الأثر في دعم فكرة الكاتب:</b> يدعم فكرته بأن البطولة الحقيقية بالأخلاق لا بالميداليات.',)}
 ${reveal('«يُعدُّ غرس هذه القيم صمام أمان» — الكلمة: «صمام أمان»','<b>المعنى المباشر:</b> قطعة تمنع الانفجار عند ارتفاع الضغط.<br><b>الدلالة الإيحائية:</b> الوقاية من الخطر وحفظ المجتمع من الانهيار.<br><b>الأثر في دعم فكرة الكاتب:</b> يدعم فكرته بأن غرس القيم ضرورة لحماية المجتمع.',1)}
 ${reveal('«لكنّ بريق الأخلاق يزداد لمعانًا بمرور الزمن» — الكلمة: «بريق»','<b>المعنى المباشر:</b> لمعان الأشياء كالذهب.<br><b>الدلالة الإيحائية:</b> الجمال والخلود والقيمة التي لا تزول، بخلاف الذهب الذي ينطفئ.<br><b>الأثر في دعم فكرة الكاتب:</b> يدعم عنوان الدرس: الأخلاق أغلى من الذهب.',1)}
 </div></div>`;

 /* النحو */
 P.nahw=`<h3>📘 القواعد النحوية: اسم الفاعل</h3>
 <div class="tsub"><button class="on" onclick="tsw(0,this)">📺 الشرح</button><button onclick="tsw(1,this)">🧪 التوضيح</button><button onclick="tsw(2,this)">✏️ التطبيق</button></div>
 <div class="tsp on"><h3 style="font-size:1.35rem">🎬 فيديو: شرح الدرس</h3>
 <video controls preload="metadata" playsinline style="width:100%;max-width:820px;display:block;margin:10px auto;border-radius:16px;border:3px solid var(--gold);background:#073439" src="${IMG}nahw-wb.mp4"></video>
 <details class="vrec"><summary>🎙️ أدوات المعلم: تسجيل صوتك على الفيديو</summary><p>اضغط «ابدأ التسجيل»: يعمل الفيديو من أوله وتُسجَّل قراءتك ويتوقّف تلقائيًا عند نهاية الفيديو (أو اضغط «إيقاف»).</p><div class="vbt"><button class="gob" onclick="vrecGo(this)">⏺ ابدأ التسجيل</button><button class="stp" onclick="vrecStop(this)" disabled>⏹ إيقاف</button><button class="pv" onclick="vrecPrev(this)" hidden>▶ معاينة الفيديو مع صوتي</button><a class="dl" hidden>⬇ حفظ ملف الصوت</a></div><audio controls hidden></audio><div class="st"></div></details></div>
 <div class="tsp"><h3 style="font-size:1.35rem">🧪 توضيح بالعرض المتحرك</h3>
 <div class="exst" id="exst-nahw"><div class="exbar"></div><div class="exs"><div class="sen">«الوفيُّ <mark>حافظ</mark>ُ العهد»</div><div class="row"><div class="cd d1"><small>الفعل الثلاثي</small><span class="em">📖</span><b>حَفِظَ</b></div><div class="ar">⟵</div><div class="cd d2"><small>اسم الفاعل</small><span class="em">👤</span><b>حافِظ</b></div></div><div class="ef">من الثلاثي: على وزن «فاعِل»</div></div><div class="exs"><div class="sen">«العاقلُ <mark>مستجيب</mark>ٌ للنصيحة»</div><div class="row"><div class="cd d1"><small>الفعل غير الثلاثي</small><span class="em">🔄</span><b>استجابَ ← يستجيبُ</b></div><div class="ar">⟵</div><div class="cd d2"><small>اسم الفاعل</small><span class="em">👤</span><b>مُستجيب</b></div></div><div class="ef">نقلب حرف المضارعة ميمًا مضمومة ونكسر ما قبل الآخر</div></div><div class="exs"><div class="sen">«<mark>المحسن</mark>ُ إلى الفقراء أجرُه عظيم»</div><div class="row"><div class="cd d1"><small>الفعل غير الثلاثي</small><span class="em">🔄</span><b>أحسنَ ← يُحسِنُ</b></div><div class="ar">⟵</div><div class="cd d2"><small>اسم الفاعل</small><span class="em">👤</span><b>مُحسِن</b></div></div><div class="ef">غير الثلاثي: مضارعه مع ميم مضمومة وكسر ما قبل الآخر</div></div><div class="exs"><div class="sen">«يعجبني الأصدقاءُ <mark>الناصحون</mark>َ»</div><div class="row"><div class="cd d1"><small>المفرد المذكر</small><span class="em">👨</span><b>ناصحٌ</b></div><div class="ar">⟵</div><div class="cd d2"><small>التأنيث والتثنية والجمع</small><span class="em">👥</span><b>ناصحة · ناصحان · ناصحون</b></div></div><div class="ef">اسم الفاعل يُذكَّر ويؤنَّث ويُثنّى ويُجمع، ويُعرب حسب موقعه</div></div><div class="exc"><button onclick="exNext('exst-nahw',1)" title="التالي">›</button><div class="dts"><i onclick="exGo('exst-nahw',0)"></i><i onclick="exGo('exst-nahw',1)"></i><i onclick="exGo('exst-nahw',2)"></i><i onclick="exGo('exst-nahw',3)"></i></div><button onclick="exNext('exst-nahw',-1)" title="السابق">‹</button><button onclick="exPlay('exst-nahw',this)" title="تشغيل/إيقاف">⏸</button></div></div></div>
 <div class="tsp"><h3 style="font-size:1.35rem">🧪 اختبر نفسك: هل الكلمة اسم فاعل؟</h3>
 <p>اضغط على الكلمات التي هي <b>اسم فاعل</b>:</p>
 <div id="sort"></div>
 <h3 style="font-size:1.35rem">✏️ أنشطة الدرس</h3>
 <p>اختر رقم السؤال ثم أجب أو اضغط «الإجابة».</p>
 <div class="pg" data-lbl="١,٢,٣,٤,٥,٦,٧,٨,٩,١٠">
 ${mcq('<b>نشاط (2):</b> «المنافسة الشريفة سلوك محمود يميّز كل محافظ على القيم». اسم الفاعل هو:',['محافظ','المنافسة','الشريفة','محمود'],'«محافظ» من (حافظ) على وزن فاعِل.')}
 ${mcq('<b>نشاط (2):</b> «أنتَ ........ يداك بالخير». اسم الفاعل من الفعل (مَدَّ):',['مادّ','مائد','مادي','مُمِدّ'],'الفعل ثلاثي (مَدَّ) فاسم فاعله على وزن فاعل: مادّ.')}
 ${mcq('<b>نشاط (2):</b> «البائح بسرّه نادم». فعل اسم الفاعل (البائح) هو:',['باحَ','بأحَ','أباحَ','استباحَ'],'البائح من (باحَ)؛ فاسم الفاعل من الثلاثي على وزن فاعل.')}
 ${mcq('<b>نشاط (2):</b> «استعرتُ من صديقي كتابًا». اسم الفاعل من (استعار):',['مُستعير','مُستعار','مُعير','مُعايِر'],'غير الثلاثي: مضارعه (يستعير) ← مُستعيرٌ.')}
 ${reveal('<b>نشاط (1):</b> ١. المؤمنُ صادقٌ في قوله. · ٢. المطيعُ لوالديه فائز. · ٣. كُنْ باذلًا للمعروف.','صادق (صَدَقَ — فاعل) · فائز (فازَ — فاعل) · باذل (بَذَلَ — فاعل).',1)}
 ${reveal('<b>نشاط (1):</b> ٤. أنا مستفيدٌ من نصائح الكبار. · ٥. لا تكن عائبًا مسيئًا لغيرك. · ٧. الفطن متعلم من أخطائه.','مستفيد (استفادَ — مُستفعِل) · عائب (عابَ — فاعل) · مسيء (أساءَ — مُفعِل) · متعلّم (تعلّمَ — مُتفعِّل).',1)}
 ${reveal('<b>نشاط (3):</b> ١. ذو الخُلُق متقبّل للآخرين. · ٢. اللاعب مشارك في المباريات.','١. ذو الخلق يتقبّل الآخرين. · ٢. اللاعب يشارك في المباريات.',1)}
 ${reveal('<b>نشاط (5):</b> ١. يعجبني الأصدقاءُ الناصحونَ.','الناصحون: نعت مرفوع وعلامة رفعه الواو لأنه جمع مذكر سالم، وفعله (نَصَحَ) ثلاثي.',1)}
 ${reveal('<b>نشاط (5):</b> ٢. يا بنيَّ، لا تكن متكبّرًا.','متكبّرًا: خبر تكن منصوب وعلامة نصبه الفتحة، وفعله (تكبّر) غير ثلاثي.',1)}
 ${reveal('<b>نشاط (5):</b> ٣. المقدّرُ لقيمة الوقت مفلحٌ.','مفلح: خبر مرفوع وعلامة رفعه الضمة، وفعله (أفلح) غير ثلاثي.',1)}
 </div></div>`;
 /* الإملاء */
 P.imla=`<h3>✍️ القواعد الإملائية: الألف اللينة في الأسماء والأفعال والحروف</h3>
 <div class="tsub"><button class="on" onclick="tsw(0,this)">📺 الشرح</button><button onclick="tsw(1,this)">🧪 التوضيح</button><button onclick="tsw(2,this)">✏️ التطبيق</button></div>
 <div class="tsp on"><h3 style="font-size:1.35rem">🎬 فيديو: شرح الدرس</h3>
 <video controls preload="metadata" playsinline style="width:100%;max-width:820px;display:block;margin:10px auto;border-radius:16px;border:3px solid var(--gold);background:#073439" src="${IMG}imla-wb.mp4"></video>
 <details class="vrec"><summary>🎙️ أدوات المعلم: تسجيل صوتك على الفيديو</summary><p>اضغط «ابدأ التسجيل»: يعمل الفيديو من أوله وتُسجَّل قراءتك ويتوقّف تلقائيًا عند نهاية الفيديو (أو اضغط «إيقاف»).</p><div class="vbt"><button class="gob" onclick="vrecGo(this)">⏺ ابدأ التسجيل</button><button class="stp" onclick="vrecStop(this)" disabled>⏹ إيقاف</button><button class="pv" onclick="vrecPrev(this)" hidden>▶ معاينة الفيديو مع صوتي</button><a class="dl" hidden>⬇ حفظ ملف الصوت</a></div><audio controls hidden></audio><div class="st"></div></details></div>
 <div class="tsp"><h3 style="font-size:1.35rem">🧪 توضيح بالعرض المتحرك</h3>
 <div class="exst" id="exst-imla"><div class="exbar"></div><div class="exs"><div class="sen">«نال <mark>رضا</mark> والديه»</div><div class="row"><div class="cd d1"><small>الأصل (ثلاثي)</small><span class="em">🔤</span><b>واو: رِضوان</b></div><div class="ar">⟵</div><div class="cd d2"><small>تُكتب</small><span class="em">✅</span><b>بالألف: رضا</b></div></div><div class="ef">ثلاثي أصله واو ← ألف (ا): عصا، علا</div></div><div class="exs"><div class="sen">«كفَّ <mark>الأذى</mark> عن الناس»</div><div class="row"><div class="cd d1"><small>الأصل (ثلاثي)</small><span class="em">🔤</span><b>ياء: أذيّة</b></div><div class="ar">⟵</div><div class="cd d2"><small>تُكتب</small><span class="em">✅</span><b>بالياء: أذى</b></div></div><div class="ef">ثلاثي أصله ياء ← (ى): فتى، هدى، رمى</div></div><div class="exs"><div class="sen">«<mark>ارتقى</mark> الشابُّ بأخلاقه»</div><div class="row"><div class="cd d1"><small>غير ثلاثي</small><span class="em">🔢</span><b>أكثر من ثلاثة أحرف</b></div><div class="ar">⟵</div><div class="cd d2"><small>تُكتب</small><span class="em">✅</span><b>بالياء دائمًا: ارتقى</b></div></div><div class="ef">غير الثلاثي ← (ى): ملتقى، مستشفى، أعطى</div></div><div class="exs"><div class="sen">«المكانةُ <mark>العليا</mark> للبارّ بوالديه»</div><div class="row"><div class="cd d1"><small>سُبقت بياء</small><span class="em">🔁</span><b>عُلْيا ← العليا</b></div><div class="ar">⟵</div><div class="cd d2"><small>تُكتب</small><span class="em">✅</span><b>بالألف: العليا</b></div></div><div class="ef">كراهية توالي ياءين: هدايا، تحيا، الدنيا</div></div><div class="exs"><div class="sen">«سافرتُ <mark>إلى</mark> فرنسا»</div><div class="row"><div class="cd d1"><small>الحروف</small><span class="em">🔠</span><b>إلى · على · حتى · بلى</b></div><div class="ar">⟵</div><div class="cd d2"><small>تُكتب</small><span class="em">✅</span><b>بالياء، وغيرها بالألف</b></div></div><div class="ef">يا، لا، ما بالألف · والأعجمي: فرنسا، يافا بالألف</div></div><div class="exc"><button onclick="exNext('exst-imla',1)" title="التالي">›</button><div class="dts"><i onclick="exGo('exst-imla',0)"></i><i onclick="exGo('exst-imla',1)"></i><i onclick="exGo('exst-imla',2)"></i><i onclick="exGo('exst-imla',3)"></i><i onclick="exGo('exst-imla',4)"></i></div><button onclick="exNext('exst-imla',-1)" title="السابق">‹</button><button onclick="exPlay('exst-imla',this)" title="تشغيل/إيقاف">⏸</button></div></div></div>
 <div class="tsp"><h3 style="font-size:1.35rem">✏️ أنشطة الدرس</h3>
 <p>اختر رقم السؤال ثم أجب أو اضغط «الإجابة».</p>
 <div class="pg" data-lbl="١,٢,٣,٤,٥">
 ${mcq('<b>نشاط (1):</b> البيتُ ........ أفئدة الأبناء.',['مهوى','مهوا'],'«مهوى» اسم غير ثلاثي (على وزن مَفعَل) فتُكتب بالياء.')}
 ${mcq('<b>نشاط (1):</b> الشابُّ بأخلاقه وآدابه ........',['ارتقى','ارتقا'],'«ارتقى» فعل غير ثلاثي فتُكتب بالياء.')}
 ${mcq('<b>نشاط (1):</b> البارُّ بوالديه له المكانة ........',['العليا','العليى'],'«العليا» سُبقت ألفها بياء فتُكتب بالألف كراهية توالي ياءين.')}
 ${mcq('<b>نشاط (1):</b> تقابل الأصدقاء في ........ الثقافي.',['المنتدى','المنتدا'],'«المنتدى» اسم غير ثلاثي فتُكتب بالياء.')}
 ${reveal('<b>نشاط (3):</b> هنا – صفا – مصطفى – فرنسا – هدايا','هنا: اسم مبني فتُكتب بالألف · صفا: ثلاثي أصله واو (صفا يصفو) · مصطفى: غير ثلاثي فتُكتب بالياء · فرنسا: اسم أعجمي فتُكتب بالألف · هدايا: سُبقت ألفها بياء فتُكتب بالألف.',1)}
 </div></div>`;
 /* التحدث */
 P.talk=`<div class="bk2">
 <div class="pgR"><div class="pgh">🎤 التحدّث · مَعًا للمستقبل</div>
 <div class="tkg"><div class="tkt">
 <div class="pt"><h4>مَعًا للمستقبل: الرياضة أخلاق… فأين ذهبت؟!</h4>
 الروح الأخلاقية العالية هي أصل الرياضة وجوهرها: أن تتقبّل الهزيمة بنفس الروح التي تتقبّل بها الفوز؛ فالغاية هي المتعة وبناء الإنسان جسدًا وروحًا وشغل فراغه فيما يفيد. أما أن تتحول كرة القدم تحديدًا إلى ساحة للتعصب والتراشق والتباغض وسوء الأخلاق، فهذا ما لا يرضاه عقل ولا دين ولا يتّسق مع الروح الرياضية.<div class="sug" style="color:#555">المصدر: بوابة «الجمهورية» الرسمية – الخميس 28 يوليو 2022م</div></div>
 <div class="pt"><h4>وردَ بإحدى القنوات الفضائية</h4>عَدّاء يخسر السباق لإنقاذ منافسه المُصاب في بطولة ميونخ 2022، الأمر الذي حظي بإشادة من الجماهير في المدرّجات، ورواد منصات التواصل واللجان الأولمبية حول العالم.</div>
 </div><div class="tks">

 </div></div>
 <div class="pgn2">١</div></div>
 <div class="pgL"><div class="pgh">✅ التسجيل والتقييم الذاتي</div><div class="rcd"><div class="rh">🎬 أسجّل رسالتي: أتحدّث عن الهدف الأسمى لممارسة الرياضة</div>
 <video class="rpv" playsinline muted hidden></video>
 <div class="rb"><button onclick="srec('v',this)">🎥 تسجيل فيديو</button><button onclick="srec('a',this)">🎙️ تسجيل صوت</button><button class="rs" onclick="srecStop(this)" disabled>⏹ إيقاف</button><span class="rt">00:00</span></div>
 <div class="rout" hidden><video class="rpl" controls playsinline></video><a class="rdl">⬇ حفظ التسجيل</a></div><div class="rst"></div></div>
 <div id="selfe"></div><div class="pgn2">٢</div></div>
 </div>`;
 /* التعبير */
 P.write=`<h3>📝 التعبير الكتابي: كتابة نصّ إقناعي</h3>
 <div class="tsub"><button class="on" onclick="tsw(0,this)">🧠 الشرح</button><button onclick="tsw(1,this)">✏️ التطبيق</button></div>
 <div class="tsp on">
 <div class="imm" id="wmm"><svg class="imm-pat" aria-hidden="true" width="100%" height="100%"><defs><pattern id="imm-p" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M30 4 L37 23 L56 30 L37 37 L30 56 L23 37 L4 30 L23 23Z" fill="none" stroke="#7a5a12" stroke-width="1.2"/></pattern></defs><rect width="100%" height="100%" fill="url(#imm-p)"/></svg><svg class="imm-links" aria-hidden="true" width="100%" height="100%"></svg><div class="imm-ttl"><small>التعبير الكتابي · الدرس الثاني</small><b>الخريطة الذهنية</b><svg class="imm-orn" viewBox="0 0 220 14" aria-hidden="true"><path d="M0 7H88M132 7H220" stroke="#c9a45a" stroke-width="1.5"/><path d="M110 1l6 6-6 6-6-6z" fill="#c9a45a"/><circle cx="96" cy="7" r="2.2" fill="#c9a45a"/><circle cx="124" cy="7" r="2.2" fill="#c9a45a"/></svg></div><div class="imm-grid"><section class="imm-card imm-k1" data-side="r"><h4><span class="imm-n">١</span>مفهومه<span class="imm-ic" aria-hidden="true">📘</span></h4><div class="imm-body"><div class="imm-row"><div class="imm-l"><span>نص يعرض فيه الكاتب <b>قضية</b> أو رأيًا معينًا، مدعومًا بالأدلة والبراهين والحجج المنطقية، بهدف <b>إقناع القارئ</b> والتأثير في عقله ووجدانه.</span></div></div></div></section><div class="imm-ctr imm-ctr1"><div class="imm-root"><svg viewBox="0 0 230 230" aria-hidden="true"><defs><radialGradient id="imm-rg" cx="40%" cy="30%"><stop offset="0" stop-color="#17908a"/><stop offset="1" stop-color="#063534"/></radialGradient><linearGradient id="imm-gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8dc8e"/><stop offset=".5" stop-color="#c08a1e"/><stop offset="1" stop-color="#f3cf74"/></linearGradient></defs><g transform="translate(115 115)"><rect x="-86" y="-86" width="172" height="172" rx="14" fill="url(#imm-rg)" stroke="url(#imm-gg)" stroke-width="5"/><rect x="-86" y="-86" width="172" height="172" rx="14" transform="rotate(45)" fill="url(#imm-rg)" stroke="url(#imm-gg)" stroke-width="5"/><circle r="76" fill="url(#imm-rg)" stroke="url(#imm-gg)" stroke-width="2"/><circle r="70" fill="none" stroke="rgba(248,220,142,.45)" stroke-dasharray="2 5"/></g></svg><div class="imm-rt"><b>النص<br>الإقناعي</b><span>كيف أكتبه؟</span></div></div></div><section class="imm-card imm-k2" data-side="l"><h4><span class="imm-n">٢</span>عناصره<span class="imm-ic" aria-hidden="true">🧱</span></h4><div class="imm-body"><div class="imm-row"><div class="imm-l"><span><b>القضية (الرأي):</b> ما يريد الكاتب إقناع القارئ به.</span></div></div><div class="imm-row"><div class="imm-l"><span><b>الحجج والأدلة:</b> أمثلة وشواهد وحقائق وتجارب وأرقام.</span></div></div><div class="imm-row"><div class="imm-l"><span><b>الترابط:</b> ترتيب منطقي وأدوات ربط مناسبة.</span></div></div><div class="imm-row"><div class="imm-l"><span><b>الخاتمة:</b> تلخيص الفكرة وتأكيدها.</span></div></div></div></section><section class="imm-card imm-k3" data-side="r"><h4><span class="imm-n">٣</span>أساليب الإقناع<span class="imm-ic" aria-hidden="true">🎯</span></h4><div class="imm-body"><div class="imm-row"><div class="imm-l"><span><b>العقلي:</b> بالأدلة والمنطق.</span></div></div><div class="imm-row"><div class="imm-l"><span><b>الوجداني:</b> بلغة صادقة وصور مؤثرة في المشاعر.</span></div></div><div class="imm-row"><div class="imm-l"><span><b>الاستشهاد:</b> بآيات وأقوال مأثورة ومواقف واقعية.</span></div></div></div></section><div class="imm-ctr"></div><section class="imm-card imm-k4" data-side="l"><h4><span class="imm-n">٤</span>خطوات كتابته<span class="imm-ic" aria-hidden="true">🪜</span></h4><div class="imm-body"><div class="imm-row"><div class="imm-l"><span>أحدّد القضية والرأي بوضوح.</span></div></div><div class="imm-row"><div class="imm-l"><span>أجمع الأدلة التي تدعم رأيي.</span></div></div><div class="imm-row"><div class="imm-l"><span>أرتّب الفكر ترتيبًا واضحًا.</span></div></div><div class="imm-row"><div class="imm-l"><span>أنهي النص بخاتمة تؤكد الفكرة.</span></div></div></div></section><section class="imm-card imm-k5" data-side="r"><h4><span class="imm-n">٥</span>أهم خصائصه<span class="imm-ic" aria-hidden="true">⭐</span></h4><div class="imm-body"><div class="imm-row"><div class="imm-l"><span><b>وضوح</b> القضية وتحديدها من البداية.</span></div></div><div class="imm-row"><div class="imm-l"><span><b>قوة</b> الحجج وتنوّعها.</span></div></div><div class="imm-row"><div class="imm-l"><span><b>لغة مؤثرة</b> وأسلوب مقنع غير متحيّز.</span></div></div><div class="imm-row"><div class="imm-l"><span><b>تسلسل منطقي</b> بأدوات ربط مناسبة.</span></div></div></div></section><div class="imm-ctr"></div><section class="imm-card imm-k6" data-side="l"><h4><span class="imm-n">٦</span>معايير جودته<span class="imm-ic" aria-hidden="true">✅</span></h4><div class="imm-body"><div class="imm-row"><div class="imm-l"><span>وضوح القضية وارتباط كل فقرة بها.</span></div></div><div class="imm-row"><div class="imm-l"><span>صحة الأدلة وتنوّعها.</span></div></div><div class="imm-row"><div class="imm-l"><span>تنويع أساليب الإقناع.</span></div></div><div class="imm-row"><div class="imm-l"><span>خاتمة تؤكد الرأي.</span></div></div><div class="imm-row"><div class="imm-l"><span>سلامة اللغة والإملاء.</span></div></div></div></section></div><div class="imm-key">🔑 <em>الضابط:</em> قضية واضحة + حجج وأدلة متنوعة + ترابط منطقي + خاتمة مؤكدة = نص إقناعي ناجح.</div></div></div>
 <div class="tsp">
 <h3 style="font-size:1.35rem">🧩 أولًا: قالب كتابة الموضوع</h3>
 <div class="sand"><b>المطلوب:</b> اكتب نصًّا إقناعيًّا للتحذير من مخاطر الفوز الذي يتطلب التخلّي عن المبادئ والقيم، مع الالتزام بعناصر النص الإقناعي وتنويع أساليب الإقناع.</div>
 <div class="wchips">أدوات ربط تعينك (اضغط لإدراجها): <button onclick="wins(this)">لأنّ</button><button onclick="wins(this)">لذلك</button><button onclick="wins(this)">فضلًا عن</button><button onclick="wins(this)">من جهة أخرى</button><button onclick="wins(this)">ومن أبرز الأدلة</button><button onclick="wins(this)">ومن ثَمّ</button><button onclick="wins(this)">وختامًا</button></div>
 <div class="wt">
  <div class="wr k0"><label>العنوان</label><input id="w-t" placeholder="اكتب عنوانًا جاذبًا لموضوعك"></div>
  <div class="wr k1"><label>① المقدمة — القضية<small>أعرض رأيي بوضوح: «أرى أنّ…» / «من الخطأ أن…»</small></label><textarea id="w-1" placeholder="..."></textarea></div>
  <div class="wr k2"><label>② الحجة الأولى (إقناع عقلي) + دليلها<small>حجة منطقية يعقبها مثال أو واقعة أو رقم</small></label><textarea id="w-2" placeholder="..."></textarea></div>
  <div class="wr k3"><label>③ الحجة الثانية (إقناع وجداني)<small>لغة مؤثرة تخاطب مشاعر القارئ</small></label><textarea id="w-3" placeholder="..."></textarea></div>
  <div class="wr k4"><label>④ الاستشهاد<small>آية أو حديث أو قول مأثور أو موقف واقعي</small></label><textarea id="w-4" placeholder="..."></textarea></div>
  <div class="wr k5"><label>⑤ الخاتمة<small>ألخّص الفكرة وأؤكدها بأسلوب مؤثر</small></label><textarea id="w-5" placeholder="..."></textarea></div>
 </div>
 <div class="wbar"><button onclick="wcomp()">🧩 اجمع نصّي</button><button onclick="wcopy()">📋 نسخ النص</button><span id="w-cnt"></span></div>
 <div id="w-out" class="wout" hidden></div>
 <h3 style="font-size:1.35rem;margin-top:26px">📄 ثانيًا: نموذج نص إقناعي</h3>
 <div class="wleg">اضغط على جزء لتمييز موضعه في النص: <button class="q" onclick="wmf('m-q',this)">القضية</button><button class="a" onclick="wmf('m-a',this)">الحجة</button><button class="e" onclick="wmf('m-e',this)">الدليل</button><button class="l" onclick="wmf('m-l',this)">أداة الربط</button><button class="s" onclick="wmf('m-s',this)">الاستشهاد</button><button class="c" onclick="wmf('m-c',this)">الخاتمة</button><button class="x" onclick="wmf('',this)">إلغاء التمييز</button></div>
 <div class="wmodel" id="wmodel"><h4>الأخلاق أولًا… ثم الميدالية</h4>
 <p><span class="m-q">أرى أنّ الأخلاق هي أساس البطولة الحقيقية، وأنها أغلى من أي ميدالية أو مكسب عابر.</span> <span class="m-a">فالفوز الذي يُنال بالتخلّي عن المبدأ أو باستغلال ضعف الآخرين لا يدوم أثره؛ إذ ينساه الناس سريعًا، بينما يبقى الموقف النبيل حيًّا في الذاكرة.</span> <span class="m-l">ومن أبرز الأدلة على ذلك</span> <span class="m-e">موقف البطل المصري محمد رشوان في أولمبياد عام 1984م، حين رفض أن يستغلّ إصابة خصمه، فنال احترام العالم وجائزة الروح الرياضية عام 1985م.</span></p>
 <p><span class="m-l">فضلًا عن ذلك،</span> <span class="m-a">فما أجمل أن يرى الشاب بطلًا يمدّ يده إلى منافسه المصاب قبل أن يمدّها إلى الكأس! إن هذه المشاهد تغرس في نفوس شبابنا النزاهة والمروءة، وتحميهم من الانتهازية والدنايا.</span> <span class="m-s">وقد قال رسولنا الكريم ﷺ: «إنما بُعثتُ لأتمّمَ صالحَ الأخلاق».</span></p>
 <p><span class="m-l">ومن ثَمّ،</span> <span class="m-c">يجب أن نغرس هذه القيم في أبنائنا؛ فالبطل الحقيقي من يفوز بأخلاقه قبل أن يفوز بالكأس، وبريق الأخلاق يبقى حيًّا في وجدان الناس.</span></p></div>
 </div>`;
}};
})();
